import paramiko
import os
import tarfile
import sys
import time

# Configuration
HOST = '47.98.41.9'
USER = 'root'
PASS = '2005221405Zhs@'
REMOTE_DIR = '/var/www/nanjing-travel'
LOCAL_ARCHIVE = 'project_deploy.tar.gz'

def get_ssh_client():
    client = paramiko.SSHClient()
    client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    client.connect(HOST, username=USER, password=PASS)
    return client

def run_command(ssh, command, sudo=False):
    print(f"Running: {command}")
    stdin, stdout, stderr = ssh.exec_command(command)
    exit_status = stdout.channel.recv_exit_status()
    out = stdout.read().decode().strip()
    err = stderr.read().decode().strip()
    if exit_status != 0:
        print(f"Error executing {command}: {err}")
    return exit_status, out

def create_archive():
    print("Packing project files...")
    # List of items to exclude
    excludes = {
        'node_modules', '.git', '.trae', '.vscode', '.idea',
        'nanjing-travel-nextjs', '南京行2.0', '南京行_release',
        LOCAL_ARCHIVE, '__pycache__', '.DS_Store'
    }
    
    with tarfile.open(LOCAL_ARCHIVE, "w:gz") as tar:
        # Walk through current directory
        for root, dirs, files in os.walk('.'):
            # Modify dirs in-place to skip excluded directories
            dirs[:] = [d for d in dirs if d not in excludes]
            
            for file in files:
                if file in excludes:
                    continue
                if file.endswith('.zip') or file.endswith('.tar.gz'):
                    continue
                    
                full_path = os.path.join(root, file)
                # Keep relative path for archive
                rel_path = os.path.relpath(full_path, '.')
                tar.add(full_path, arcname=rel_path)

def deploy():
    ssh = get_ssh_client()
    sftp = ssh.open_sftp()
    
    # 1. Detect OS
    print("Detecting OS...")
    _, os_info = run_command(ssh, "cat /etc/os-release")
    is_debian = "debian" in os_info.lower() or "ubuntu" in os_info.lower()
    pkg_manager = "apt-get" if is_debian else "yum"
    
    # 2. Install Dependencies
    print("Checking Node.js...")
    status, _ = run_command(ssh, "node -v")
    if status != 0:
        print("Installing Node.js...")
        if is_debian:
            run_command(ssh, "curl -fsSL https://deb.nodesource.com/setup_18.x | bash -")
            run_command(ssh, "apt-get install -y nodejs git")
        else:
            run_command(ssh, "curl -fsSL https://rpm.nodesource.com/setup_18.x | bash -")
            run_command(ssh, "yum install -y nodejs git")
    
    # Install PM2
    run_command(ssh, "npm install -g pm2")

    # 3. Setup Remote Directory
    run_command(ssh, f"mkdir -p {REMOTE_DIR}")
    
    # 4. Upload Archive
    print(f"Uploading {LOCAL_ARCHIVE}...")
    sftp.put(LOCAL_ARCHIVE, f"/tmp/{LOCAL_ARCHIVE}")
    
    # 5. Extract
    print("Extracting files...")
    run_command(ssh, f"tar -xzf /tmp/{LOCAL_ARCHIVE} -C {REMOTE_DIR}")
    run_command(ssh, f"rm /tmp/{LOCAL_ARCHIVE}")
    
    # 6. Install Project Deps
    print("Installing project dependencies...")
    run_command(ssh, f"cd {REMOTE_DIR} && npm install")
    
    # 7. Start Application
    print("Starting application with PM2...")
    run_command(ssh, f"cd {REMOTE_DIR} && pm2 delete nanjing-travel || true")
    run_command(ssh, f"cd {REMOTE_DIR} && pm2 start server.js --name nanjing-travel")
    run_command(ssh, "pm2 save")
    run_command(ssh, "pm2 startup")
    
    # 8. Configure Firewall
    print("Configuring firewall...")
    if is_debian:
        run_command(ssh, "ufw allow 3000/tcp")
    else:
        run_command(ssh, "firewall-cmd --zone=public --add-port=3000/tcp --permanent")
        run_command(ssh, "firewall-cmd --reload")
        
    # 9. Setup SSH Key for Git (Convenience)
    print("Setting up SSH key for passwordless access...")
    local_key_path = os.path.expanduser('~/.ssh/id_rsa.pub')
    if os.path.exists(local_key_path):
        with open(local_key_path, 'r', encoding='utf-8') as f:
            pub_key = f.read().strip()
        run_command(ssh, "mkdir -p ~/.ssh && chmod 700 ~/.ssh")
        # Check if key already exists to avoid duplicates
        _, auth_keys = run_command(ssh, "cat ~/.ssh/authorized_keys")
        if pub_key not in auth_keys:
            run_command(ssh, f"echo '{pub_key}' >> ~/.ssh/authorized_keys && chmod 600 ~/.ssh/authorized_keys")
            print("SSH key added.")
        else:
            print("SSH key already exists.")
    else:
        print("Local SSH key not found. Skipping authorized_keys setup.")

    ssh.close()
    print("Deployment Success!")
    print(f"Access your site at: http://{HOST}:3000")

if __name__ == "__main__":
    try:
        create_archive()
        deploy()
    except Exception as e:
        print(f"Deployment failed: {e}")
    finally:
        if os.path.exists(LOCAL_ARCHIVE):
            os.remove(LOCAL_ARCHIVE)

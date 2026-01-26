import paramiko
import os
import sys

HOST = '47.98.41.9'
USER = 'root'
PASS = '2005221405Zhs@'

def run_command(ssh, command):
    stdin, stdout, stderr = ssh.exec_command(command)
    exit_status = stdout.channel.recv_exit_status()
    out = stdout.read().decode().strip()
    return out

def main():
    # 1. Generate SSH Key if missing
    key_path = os.path.expanduser('~/.ssh/id_rsa')
    pub_key_path = key_path + '.pub'
    
    if not os.path.exists(key_path):
        print("Generating local SSH key...")
        # Windows might not have ssh-keygen in path, but usually it does.
        # Use subprocess to call it.
        import subprocess
        try:
            subprocess.run(['ssh-keygen', '-t', 'rsa', '-f', key_path, '-N', ''], check=True)
        except Exception as e:
            print(f"Failed to generate key: {e}")
            return

    if not os.path.exists(pub_key_path):
        print("Public key not found even after generation.")
        return

    with open(pub_key_path, 'r') as f:
        pub_key = f.read().strip()

    # 2. Connect to Server
    print("Connecting to server...")
    ssh = paramiko.SSHClient()
    ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    ssh.connect(HOST, username=USER, password=PASS)

    # 3. Upload Key
    print("Uploading SSH key...")
    run_command(ssh, "mkdir -p ~/.ssh && chmod 700 ~/.ssh")
    auth_keys = run_command(ssh, "cat ~/.ssh/authorized_keys")
    if pub_key not in auth_keys:
        run_command(ssh, f"echo '{pub_key}' >> ~/.ssh/authorized_keys && chmod 600 ~/.ssh/authorized_keys")
        print("Key added.")
    else:
        print("Key already exists.")

    # 4. Check Port 80
    print("Checking Port 80 usage...")
    # netstat might not be installed. ss is better.
    out = run_command(ssh, "ss -tulpn | grep :80")
    if out:
        print(f"Port 80 is in use:\n{out}")
        print("Warning: Port 80 is occupied. Not installing Nginx automatically to avoid conflict.")
    else:
        print("Port 80 is free. Installing Nginx proxy...")
        # Install Nginx
        _, os_info = run_command(ssh, "cat /etc/os-release"), run_command(ssh, "cat /etc/os-release")
        # Re-using logic from previous script roughly
        run_command(ssh, "yum install -y nginx")
        
        # Config
        conf = """server {
    listen 80;
    server_name _;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}"""
        # Upload config
        run_command(ssh, "echo '" + conf + "' > /etc/nginx/conf.d/nanjing.conf")
        # Remove default if exists? Usually welcome.conf or default.conf
        
        # Start
        run_command(ssh, "systemctl enable nginx")
        run_command(ssh, "systemctl restart nginx")
        print("Nginx configured on Port 80 -> 3000")

    ssh.close()

if __name__ == "__main__":
    main()

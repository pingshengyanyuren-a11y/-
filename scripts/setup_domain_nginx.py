import paramiko
import time

HOST = '47.98.41.9'
USER = 'root'
PASS = '2005221405Zhs@'

def run_command(ssh, command):
    print(f"Running: {command}")
    stdin, stdout, stderr = ssh.exec_command(command)
    exit_status = stdout.channel.recv_exit_status()
    out = stdout.read().decode().strip()
    err = stderr.read().decode().strip()
    if exit_status != 0:
        print(f"Error: {err}")
    return out

def main():
    try:
        ssh = paramiko.SSHClient()
        ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
        ssh.connect(HOST, username=USER, password=PASS)

        # 1. Configure Nginx for the domain
        print("Configuring Nginx...")
        
        # Nginx config content
        config = """server {
    listen 80;
    server_name nanjingtravel.online www.nanjingtravel.online;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}"""
        
        # Write config file
        # Escaping $ for shell command
        safe_config = config.replace('$', '\\$')
        run_command(ssh, f"echo '{safe_config}' > /etc/nginx/conf.d/nanjing-travel.conf")
        
        # 2. Check and Reload
        print("Testing Nginx configuration...")
        out = run_command(ssh, "nginx -t")
        if "successful" in out or "ok" in out:
            print("Configuration valid. Reloading Nginx...")
            run_command(ssh, "systemctl reload nginx")
            print("✅ Nginx reloaded! Domain mapping is ready.")
        else:
            print("❌ Nginx configuration test failed. Please check logs.")

        ssh.close()
    except Exception as e:
        print(f"Connection failed: {e}")

if __name__ == "__main__":
    main()

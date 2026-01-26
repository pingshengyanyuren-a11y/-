import paramiko

HOST = '47.98.41.9'
USER = 'root'
PASS = '2005221405Zhs@'

def run_command(ssh, command):
    stdin, stdout, stderr = ssh.exec_command(command)
    return stdout.read().decode('utf-8', errors='ignore').strip(), stderr.read().decode('utf-8', errors='ignore').strip()

def main():
    ssh = paramiko.SSHClient()
    ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    ssh.connect(HOST, username=USER, password=PASS)
    
    # Updated Nginx config to include the IP address in server_name
    # This allows http://47.98.41.9 to work directly
    config = """server {
    listen 80;
    server_name nanjingtravel.online www.nanjingtravel.online 47.98.41.9;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}"""

    # Escape $ for shell
    safe_config = config.replace('$', '\\$')
    
    target_dir = "/www/server/panel/vhost/nginx"
    print(f"Updating Nginx config in {target_dir}/nanjing-travel.conf...")
    
    run_command(ssh, f"echo '{safe_config}' > {target_dir}/nanjing-travel.conf")
    
    print("Reloading Nginx...")
    out, err = run_command(ssh, "/www/server/nginx/sbin/nginx -s reload")
    if err:
        print(f"Error: {err}")
    else:
        print("Nginx reloaded successfully!")
    
    ssh.close()

if __name__ == "__main__":
    main()

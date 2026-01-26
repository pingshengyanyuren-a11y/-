import paramiko

HOST = '47.98.41.9'
USER = 'root'
PASS = '2005221405Zhs@'

def run_command(ssh, command):
    print(f"Running: {command}")
    stdin, stdout, stderr = ssh.exec_command(command)
    exit_status = stdout.channel.recv_exit_status()
    return stdout.read().decode().strip()

def main():
    try:
        ssh = paramiko.SSHClient()
        ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
        ssh.connect(HOST, username=USER, password=PASS)

        # 1. The path seems to be custom (Baota/Pagoda Panel?)
        # /www/server/panel/vhost/nginx/
        # My previous write to /etc/nginx/conf.d/ might be ignored or not included.
        # Let's check where nginx.conf includes files from.
        print("Checking nginx.conf includes...")
        out = run_command(ssh, "cat /www/server/nginx/conf/nginx.conf")
        
        target_dir = "/etc/nginx/conf.d" # Default guess
        if "include /www/server/panel/vhost/nginx/*.conf;" in out:
            target_dir = "/www/server/panel/vhost/nginx"
        
        print(f"Target config directory seems to be: {target_dir}")

        # 2. Write config to the CORRECT location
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
        safe_config = config.replace('$', '\\$')
        run_command(ssh, f"echo '{safe_config}' > {target_dir}/nanjing-travel.conf")
        
        # 3. Reload
        print("Reloading Nginx...")
        run_command(ssh, "/www/server/nginx/sbin/nginx -s reload") 
        # Or standard systemctl if available
        # run_command(ssh, "systemctl reload nginx")
        
        print("Done.")
        ssh.close()
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    main()

import paramiko

HOST = '47.98.41.9'
USER = 'root'
PASS = '2005221405Zhs@'

def run_command(ssh, command):
    stdin, stdout, stderr = ssh.exec_command(command)
    return stdout.read().decode('utf-8', errors='ignore').strip()

def main():
    ssh = paramiko.SSHClient()
    ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    ssh.connect(HOST, username=USER, password=PASS)
    
    print("Checking PM2 status:")
    print(run_command(ssh, "pm2 list"))
    
    print("\nChecking if .env exists:")
    print(run_command(ssh, "ls -la /var/www/nanjing-travel/.env"))
    
    print("\nChecking music directory:")
    print(run_command(ssh, "ls /var/www/nanjing-travel/music"))
    
    ssh.close()

if __name__ == "__main__":
    main()

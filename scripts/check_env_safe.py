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
    
    print("Checking .env content (masking sensitive data):")
    content = run_command(ssh, "cat /var/www/nanjing-travel/.env")
    for line in content.split('\n'):
        if 'KEY' in line or 'SECRET' in line or 'PASS' in line:
            key, val = line.split('=', 1)
            print(f"{key}=********")
        else:
            print(line)
    
    ssh.close()

if __name__ == "__main__":
    main()

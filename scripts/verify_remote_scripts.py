import paramiko

HOST = '47.98.41.9'
USER = 'root'
PASS = '2005221405Zhs@'

def run_command(ssh, command):
    stdin, stdout, stderr = ssh.exec_command(command)
    return stdout.read().decode().strip()

def main():
    ssh = paramiko.SSHClient()
    ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    ssh.connect(HOST, username=USER, password=PASS)
    
    print("Checking scripts.js playlist:")
    out = run_command(ssh, "grep -C 5 \"dongmian.mp3\" /var/www/nanjing-travel/js/scripts.js")
    print(out)
    
    ssh.close()

if __name__ == "__main__":
    main()

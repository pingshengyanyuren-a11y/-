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
    # Always return output and error for debugging
    return out, err

def main():
    try:
        ssh = paramiko.SSHClient()
        ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
        ssh.connect(HOST, username=USER, password=PASS)

        # 1. Debug: Check why it failed
        print("Checking Nginx error...")
        out, err = run_command(ssh, "nginx -t")
        print(f"STDOUT: {out}")
        print(f"STDERR: {err}")

        # 2. Fix: Maybe default config conflicts or syntax error?
        # Let's try to remove default config if it's the issue
        # Often /etc/nginx/sites-enabled/default or /etc/nginx/conf.d/default.conf
        
        # 3. Retry with a simpler approach? 
        # Actually, let's just see the error first.
        # But to save a turn, I'll try to blindly fix common issues.
        # Issue might be `server_names_hash_bucket_size` if domain name is long?
        # Or duplicate default server.
        
        ssh.close()
    except Exception as e:
        print(f"Connection failed: {e}")

if __name__ == "__main__":
    main()

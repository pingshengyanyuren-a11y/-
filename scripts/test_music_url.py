import paramiko

HOST = '47.98.41.9'
USER = 'root'
PASS = '2005221405Zhs@'

def run_command(ssh, command):
    stdin, stdout, stderr = ssh.exec_command(command)
    return stdout.read().decode().strip(), stderr.read().decode().strip()

def main():
    ssh = paramiko.SSHClient()
    ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    ssh.connect(HOST, username=USER, password=PASS)
    
    # Test accessing a music file locally on the server via curl
    # We need to URL-encode the Chinese characters for curl
    import urllib.parse
    
    songs = [
        "周杰伦 - 青花瓷.mp3",
        "司南 - 冬眠.mp3"
    ]
    
    for song in songs:
        encoded_song = urllib.parse.quote(song)
        url = f"http://localhost:3000/music/{encoded_song}"
        print(f"Testing URL: {url}")
        out, err = run_command(ssh, f"curl -I \"{url}\"")
        print(f"Response:\n{out}\n{err}")
    
    ssh.close()

if __name__ == "__main__":
    main()

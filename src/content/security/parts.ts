import type { Lesson, Part } from '../types'
import { build } from '../parts'
import { lesson as s0l1 } from './lessons/s0-l1'

// ภาคและบทตามผัง roadmap.sh/cyber-security: ภาค = กล่องเหลืองบนเส้นหลัก
// ทุกกล่องในผังเป็น 1 บท คลิกเรียนทีละบท / กลุ่ม '' = หัวข้อหลักของภาค, กลุ่มอื่น = หัวข้อย่อยที่แตกกิ่งออกไป
// บทที่ยังไม่เขียนเป็นโครง (building) เขียนเสร็จแล้วใส่ใน readyLessons
type Group = [groupTh: string, titles: string[]]

/** บทที่เขียนเสร็จแล้ว แทนที่โครงบทที่รหัสเดียวกัน */
const readyLessons: Lesson[] = [s0l1]

// shortcut: รหัสบทนับตามลำดับในภาค (s<ภาค>-l<ลำดับ>) ถ้าแทรกบทกลางภาค รหัสบทหลังจากนั้นจะเลื่อน
// ความคืบหน้าและไฟล์เสียงผูกกับรหัสบท จึงเช็กว่าบทที่พร้อมแล้วยังตรงกับชื่อบทในผัง ถ้าเลื่อนจะพังตั้งแต่โหลด
function part(n: number, titleTh: string, en: string, groups: Group[]): Part {
  const rows = groups.flatMap(([g, ts]) => ts.map((t) => ({ g, t })))
  const lessons = build(n, rows.map((r, i) => [`s${n}-l${i + 1}`, r.t])).map((l) => {
    const r = readyLessons.find((x) => x.id === l.id)
    if (r && (r.titleTh !== l.titleTh || r.order !== l.order)) throw new Error(`บท ${l.id}: ชื่อหรือลำดับไม่ตรงกับผัง (${r.titleTh} ≠ ${l.titleTh}) รหัสบทเลื่อนหรือเปล่า`)
    return r ?? l
  })
  return { part: n, titleTh, examDomain: en, lessons: lessons.map((l, i) => (rows[i].g ? { ...l, groupTh: rows[i].g } : l)) }
}

export const securityParts: Part[] = [
  part(0, 'ทักษะ IT พื้นฐาน', 'Fundamental IT Skills', [
    ['', ['ฮาร์ดแวร์ในคอมพิวเตอร์', 'การเชื่อมต่อแบบต่าง ๆ และหน้าที่']],
    ['การเชื่อมต่อ', ['NFC', 'WiFi', 'Bluetooth', 'Infrared']],
    ['', ['แก้ปัญหาแบบไม่ขึ้นกับระบบปฏิบัติการ', 'ชุดโปรแกรมยอดนิยม']],
    ['ชุดโปรแกรม', ['MS Office Suite', 'iCloud', 'Google Suite']],
    ['', ['พื้นฐานเครือข่ายคอมพิวเตอร์']],
  ]),
  part(1, 'ระบบปฏิบัติการ', 'Operating Systems', [
    ['ระบบปฏิบัติการ', ['Windows', 'Linux', 'MacOS']],
    ['', [
      'ติดตั้งและตั้งค่า', 'รุ่นต่าง ๆ ต่างกันยังไง', 'ใช้งานผ่าน GUI และ CLI', 'สิทธิ์ (Permissions)',
      'ติดตั้งโปรแกรม', 'สร้าง อ่าน แก้ ลบไฟล์', 'แก้ปัญหา', 'คำสั่งที่ใช้บ่อย',
    ]],
  ]),
  part(2, 'ความรู้เครือข่าย', 'Networking Knowledge', [
    ['', ['OSI Model', 'โปรโตคอลที่ใช้บ่อย', 'พอร์ตที่ใช้บ่อย', 'SSL และ TLS เบื้องต้น', 'NAS และ SAN', 'Subnetting เบื้องต้น', 'IP สาธารณะกับ IP ส่วนตัว']],
    ['ศัพท์เรื่อง IP', ['localhost', 'loopback', 'CIDR', 'subnet mask', 'default gateway']],
    ['ศัพท์เครือข่าย', ['VLAN', 'DMZ', 'ARP', 'VM', 'DHCP', 'DNS', 'NAT', 'IP', 'Router', 'Switch', 'VPN']],
    ['ประเภทเครือข่าย', ['MAN', 'LAN', 'WAN', 'WLAN']],
    ['หน้าที่ของแต่ละตัว', ['หน้าที่ของ DHCP', 'หน้าที่ของ DNS', 'หน้าที่ของ NTP', 'หน้าที่ของ IPAM']],
    ['รูปแบบเครือข่าย (Topology)', ['Star', 'Ring', 'Mesh', 'Bus']],
    ['โปรโตคอลเครือข่าย', ['SSH', 'RDP', 'FTP', 'SFTP', 'HTTP / HTTPS', 'SSL / TLS']],
    ['Virtualization เบื้องต้น', ['Hypervisor', 'Virtual Machine', 'Guest OS', 'Host OS']],
    ['โปรแกรม Virtualization', ['VMware', 'VirtualBox', 'ESXi', 'Proxmox']],
    ['เครื่องมือแก้ปัญหา', [
      'ipconfig', 'ping', 'dig', 'netstat', 'route', 'nmap', 'tcpdump', 'arp', 'tracert', 'nslookup', 'iptables',
      'Packet Sniffers', 'Port Scanners', 'Protocol Analyzers',
    ]],
    ['วิธียืนยันตัวตน', ['Kerberos', 'RADIUS', 'LDAP', 'SSO', 'Certificates', 'Local Auth']],
  ]),
  part(3, 'แนวคิดความปลอดภัย', 'Security Skills and Knowledge', [
    ['', [
      'เครื่องมือแฮกที่ใช้บ่อย', 'Exploit Framework', 'ป้องกันหลายชั้น (Defense in Depth)', 'Runbook',
      'นิติวิทยาศาสตร์ดิจิทัลเบื้องต้น (Forensics)', 'ล่าภัยคุกคาม (Threat Hunting)', 'จัดการช่องโหว่ (Vulnerability Management)',
      'Reverse Engineering เบื้องต้น', 'กติกาการทดสอบเจาะระบบ (Rules of Engagement)', 'Perimeter, DMZ และ Segmentation',
      'Zero Trust', 'บทบาทของ Compliance และผู้ตรวจสอบ', 'ความเสี่ยงคืออะไร', 'สำรองข้อมูลและการฟื้นตัว',
      'Cyber Kill Chain', 'MFA และ 2FA', 'Honeypot', 'Hardening ระบบปฏิบัติการ', 'การแยกระบบ (Isolation)',
      'IDS และ IPS', 'Authentication กับ Authorization', 'ทีมสีน้ำเงิน แดง ม่วง', 'False Negative / False Positive',
      'True Negative / True Positive', 'Threat Intel และ OSINT', 'Handshake', 'CIA Triad',
      'ยกระดับสิทธิ์ (Privilege Escalation)', 'การโจมตีเว็บและ OWASP Top 10', 'มัลแวร์ทำงานยังไง มีแบบไหนบ้าง',
    ]],
  ]),
  part(4, 'เครื่องมือ มาตรฐาน และการรับมือ', 'Security Skills and Knowledge', [
    ['เครื่องมือสืบหาและรับมือเหตุ', [
      'nmap', 'tracert', 'nslookup', 'dig', 'curl', 'ipconfig', 'hping', 'ping', 'arp', 'cat', 'dd', 'head', 'tail', 'grep',
      'wireshark', 'winhex', 'memdump', 'FTK Imager', 'autopsy',
    ]],
    ['วิทยาการเข้ารหัสเบื้องต้น', ['Salting', 'Hashing', 'Key Exchange', 'PKI', 'Private vs Public Keys', 'Obfuscation']],
    ['Framework', ['ATT&CK', 'Kill Chain', 'Diamond Model']],
    ['มาตรฐาน', ['ISO', 'NIST', 'RMF', 'CIS', 'CSF']],
    ['Distro สำหรับแฮก', ['ParrotOS', 'Kali Linux']],
    ['SIEM และ SOAR', ['SIEM', 'SOAR']],
    ['ใช้เครื่องมือผิดจุดประสงค์', ['LOLBAS', 'GTFOBins', 'WADComs']],
    ['หาและอ่าน log', ['Event Logs', 'syslogs', 'netflow', 'Packet Captures', 'Firewall Logs']],
    ['แนวคิด Hardening', ['MAC-based', 'NAC-based', 'Port Blocking', 'Group Policy', 'ACLs', 'Sinkholes', 'Patching', 'Jump Server', 'Endpoint Security']],
    ['โปรโตคอลปลอดภัยกับไม่ปลอดภัย', ['FTP vs SFTP', 'SSL vs TLS', 'IPSEC', 'DNSSEC', 'LDAPS', 'SRTP', 'S/MIME']],
    ['ศัพท์ที่ต้องรู้', [
      'Antivirus', 'Antimalware', 'EDR', 'DLP', 'Firewall & Nextgen Firewall', 'HIPS', 'NIDS', 'NIPS',
      'Host Based Firewall', 'Sandboxing', 'ACL', 'EAP vs PEAP', 'WPS', 'WPA vs WPA2 vs WPA3 vs WEP',
    ]],
    ['ขั้นตอนรับมือเหตุ (Incident Response)', ['Preparation', 'Identification', 'Containment', 'Eradication', 'Recovery', 'Lessons Learned']],
    ['จัดประเภทภัย', ['Zero Day', 'Known vs Unknown', 'APT']],
    ['เครื่องมือที่ใช้บ่อย', ['VirusTotal', 'Joe Sandbox', 'any.run', 'urlvoid', 'urlscan', 'WHOIS']],
    ['รู้ว่ากำลังคุยกับใคร', ['Stakeholders', 'HR', 'Legal', 'Compliance', 'Management']],
  ]),
  part(5, 'รู้จักการโจมตี', 'Attack Types and Differences', [
    ['ประเภทการโจมตี', [
      'Phishing', 'Vishing', 'Whaling', 'Smishing', 'Spam vs Spim', 'Shoulder Surfing', 'Dumpster Diving', 'Tailgating',
      'Zero day', 'Social Engineering', 'Reconnaissance', 'Impersonation', 'Watering Hole Attack', 'Drive by Attack',
      'Typo Squatting', 'Brute Force vs Password Spray',
    ]],
    ['การโจมตีที่พบบ่อย', [
      'DoS vs DDoS', 'MITM', 'Spoofing', 'Evil Twin', 'DNS Poisoning', 'Deauth Attack', 'VLAN Hopping', 'Rogue Access Point',
      'Buffer Overflow', 'Memory Leak', 'SQL Injection', 'XSS', 'CSRF', 'Replay Attack', 'Pass the Hash', 'Directory Traversal',
    ]],
  ]),
  part(6, 'ความปลอดภัยบนคลาวด์', 'Cloud Skills and Knowledge', [
    ['', [
      'ความปลอดภัยบนคลาวด์', 'คลาวด์กับเซิร์ฟเวอร์ในบริษัท (On-premises)', 'Infrastructure as Code', 'Serverless',
      'ขั้นตอนขึ้นระบบบนคลาวด์',
    ]],
    ['บริการคลาวด์', ['SaaS', 'PaaS', 'IaaS']],
    ['รูปแบบคลาวด์', ['Private', 'Public', 'Hybrid']],
    ['ผู้ให้บริการคลาวด์', ['AWS', 'GCP', 'Azure']],
    ['ที่เก็บไฟล์บนคลาวด์', ['S3', 'Dropbox', 'Box', 'OneDrive', 'Google Drive', 'iCloud']],
  ]),
  part(7, 'การเขียนโปรแกรม', 'Programming Skills', [
    ['', ['Python', 'Go', 'JavaScript', 'C++', 'Bash', 'PowerShell']],
  ]),
  part(8, 'แหล่งฝึกและใบรับรอง', 'CTFs & Certifications', [
    ['CTF (Capture the Flag)', ['HackTheBox', 'TryHackMe', 'VulnHub', 'picoCTF', 'SANS Holiday Hack Challenge']],
    ['ใบรับรองขั้นต้น', ['CompTIA A+', 'CompTIA Linux+', 'CompTIA Network+', 'CCNA', 'CompTIA Security+']],
    ['ใบรับรองขั้นสูง', ['CEH', 'CISA', 'CISM', 'GSEC', 'GPEN', 'GWAPT', 'GIAC', 'OSCP', 'CREST', 'CISSP']],
  ]),
]

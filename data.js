const STANDARDS = {
  "53": {
    "name": "NIST SP 800-53 Rev. 5",
    "fullName": "NIST SP 800-53 Rev. 5 (Release 5.2.0), Security and Privacy Controls for Information Systems and Organizations",
    "link": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final"
  },
  "ISO": {
    "name": "ISO/IEC 27001:2022",
    "fullName": "ISO/IEC 27001:2022 Information security, cybersecurity and privacy protection - Information security management systems - Requirements (Annex A, Table A.1)",
    "link": "https://www.iso.org/standard/27001"
  },
  "CSF": {
    "name": "NIST CSF 2.0",
    "fullName": "NIST Cybersecurity Framework (CSF) 2.0 - NIST CSWP 29, Appendix A (CSF Core)",
    "link": "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
  },
  "PCI": {
    "name": "PCI DSS v4.0.1",
    "fullName": "Payment Card Industry Data Security Standard v4.0.1 - Requirements and Testing Procedures",
    "link": "https://www.pcisecuritystandards.org/document_library/"
  }
};

const SECTIONS = [
  {
    "id": "GOV",
    "name": "Governance, Risk & Human Factor",
    "ar": "الحوكمة والمخاطر والعنصر البشري",
    "de": "Governance, Risiko & Faktor Mensch"
  },
  {
    "id": "IAM",
    "name": "Access Control & Identity Management",
    "ar": "التحكم في الوصول وإدارة الهوية",
    "de": "Zugriffskontrolle & Identitätsmanagement"
  },
  {
    "id": "NET",
    "name": "Network & Infrastructure Security",
    "ar": "أمن الشبكات والبنية التحتية",
    "de": "Netzwerk- & Infrastruktursicherheit"
  },
  {
    "id": "AVM",
    "name": "Asset & Vulnerability Management",
    "ar": "إدارة الأصول والثغرات",
    "de": "Asset- & Schwachstellenmanagement"
  },
  {
    "id": "DPE",
    "name": "Data Protection & Encryption (at rest)",
    "ar": "حماية البيانات والتشفير (البيانات المخزنة)",
    "de": "Datenschutz & Verschlüsselung (gespeicherte Daten)"
  },
  {
    "id": "DIT",
    "name": "Secure Transmission, PKI & Key Management",
    "ar": "النقل الآمن والبنية التحتية للمفاتيح العامة (PKI) وإدارة المفاتيح",
    "de": "Sichere Übertragung, PKI & Schlüsselmanagement"
  },
  {
    "id": "DIU",
    "name": "Data-in-Use, Logging & Monitoring",
    "ar": "البيانات قيد الاستخدام والسجلات والمراقبة",
    "de": "Daten in Nutzung, Protokollierung & Überwachung"
  },
  {
    "id": "IRC",
    "name": "Incident Response & Business Continuity",
    "ar": "الاستجابة للحوادث واستمرارية الأعمال",
    "de": "Incident Response & Business Continuity"
  },
  {
    "id": "VSC",
    "name": "Vendor & Supply Chain Risk",
    "ar": "مخاطر الموردين وسلسلة التوريد",
    "de": "Lieferanten- & Lieferkettenrisiko"
  }
];

const PEOPLE = {
  "CISO": {
    "en": "CISO",
    "ar": "مدير أمن المعلومات (CISO)",
    "de": "CISO"
  },
  "GRC": {
    "en": "Head of GRC",
    "ar": "رئيس الحوكمة والمخاطر والامتثال",
    "de": "Leitung GRC"
  },
  "DPO": {
    "en": "Data Protection Officer",
    "ar": "مسؤول حماية البيانات",
    "de": "Datenschutzbeauftragte/r"
  },
  "ARCH": {
    "en": "Enterprise Architect",
    "ar": "مهندس المعمارية المؤسسية",
    "de": "Unternehmensarchitekt/in"
  },
  "HR": {
    "en": "HR & Training Lead",
    "ar": "مسؤول الموارد البشرية والتدريب",
    "de": "Leitung HR & Schulung"
  },
  "MAIL": {
    "en": "Email Administrator",
    "ar": "مسؤول البريد الإلكتروني",
    "de": "E-Mail-Administrator/in"
  },
  "IAM": {
    "en": "IAM Manager",
    "ar": "مدير إدارة الهوية والوصول",
    "de": "IAM-Manager/in"
  },
  "ITOPS": {
    "en": "Head of IT Operations",
    "ar": "رئيس عمليات تقنية المعلومات",
    "de": "Leitung IT-Betrieb"
  },
  "OWN": {
    "en": "Business Data Owners",
    "ar": "ملّاك بيانات الأعمال",
    "de": "Fachliche Dateneigentümer"
  },
  "FAC": {
    "en": "Physical Security Manager",
    "ar": "مدير الأمن المادي",
    "de": "Leitung physische Sicherheit"
  },
  "APPSEC": {
    "en": "Application Security Lead",
    "ar": "مسؤول أمن التطبيقات",
    "de": "Leitung Anwendungssicherheit"
  },
  "DEVOPS": {
    "en": "DevOps Lead",
    "ar": "مسؤول DevOps",
    "de": "DevOps-Leitung"
  },
  "NET": {
    "en": "Network Administrator",
    "ar": "مسؤول الشبكات",
    "de": "Netzwerkadministrator/in"
  },
  "DIGI": {
    "en": "Head of Digital Channels",
    "ar": "رئيس القنوات الرقمية",
    "de": "Leitung digitale Kanäle"
  },
  "ISP": {
    "en": "ISP / DDoS Scrubbing Provider",
    "ar": "مزوّد الإنترنت / خدمة تنظيف DDoS",
    "de": "Internetanbieter / DDoS-Bereinigungsdienst"
  },
  "SOC": {
    "en": "SOC Manager & Security Analysts",
    "ar": "مدير مركز العمليات الأمنية والمحللون",
    "de": "SOC-Leitung & Sicherheitsanalysten"
  },
  "MSSP": {
    "en": "External MSSP",
    "ar": "مزوّد الخدمات الأمنية المُدارة (MSSP)",
    "de": "Externer MSSP"
  },
  "DBA": {
    "en": "Database Administrator",
    "ar": "مسؤول قواعد البيانات",
    "de": "Datenbankadministrator/in"
  },
  "CARD": {
    "en": "Card Operations Manager",
    "ar": "مدير عمليات البطاقات",
    "de": "Leitung Kartenbetrieb"
  },
  "PKI": {
    "en": "PKI Officer & Key Custodians",
    "ar": "مسؤول PKI وأمناء المفاتيح",
    "de": "PKI-Verantwortliche/r & Schlüsselverwahrer"
  },
  "PAY": {
    "en": "Payments Integration Architect",
    "ar": "مهندس تكامل المدفوعات",
    "de": "Architekt/in Zahlungsintegration"
  },
  "CLOUD": {
    "en": "Cloud Architect",
    "ar": "مهندس السحابة",
    "de": "Cloud-Architekt/in"
  },
  "DATA": {
    "en": "Head of Data & AI",
    "ar": "رئيس البيانات والذكاء الاصطناعي",
    "de": "Leitung Daten & KI"
  },
  "BCM": {
    "en": "BCM / DR Manager",
    "ar": "مدير استمرارية الأعمال والتعافي من الكوارث",
    "de": "BCM- / Notfallmanager/in"
  },
  "LEGAL": {
    "en": "Legal & Communications",
    "ar": "الشؤون القانونية والاتصال",
    "de": "Recht & Kommunikation"
  },
  "VRM": {
    "en": "Vendor Risk & Procurement",
    "ar": "مخاطر الموردين والمشتريات",
    "de": "Lieferantenrisiko & Einkauf"
  }
};

const REFERENCES = {
  "ISO:6.1.2": {
    "standard": "ISO",
    "control": "6.1.2",
    "title": "Information security risk assessment",
    "text": "Define and apply a repeatable process that identifies risks to the confidentiality, integrity and availability of information, names a risk owner for each, and analyses and evaluates them against agreed risk-acceptance criteria.",
    "type": "summary"
  },
  "CSF:ID.RA-05": {
    "standard": "CSF",
    "control": "ID.RA-05",
    "title": "Risk Assessment",
    "text": "Threats, vulnerabilities, likelihoods, and impacts are used to understand inherent risk and inform risk response prioritization",
    "type": "official"
  },
  "53:RA-3": {
    "standard": "53",
    "control": "RA-3",
    "title": "Risk Assessment",
    "text": "a. Conduct a risk assessment, including:\n  1. Identifying threats to and vulnerabilities in the system;\n  2. Determining the likelihood and magnitude of harm from unauthorized access, use, disclosure, disruption, modification, or destruction of the system, the information it processes, stores, or transmits, and any related information; and\n  3. Determining the likelihood and impact of adverse effects on individuals arising from the processing of personally identifiable information;\nb. Integrate risk assessment results and risk management decisions from the organization and mission or business process perspectives with system-level risk assessments;\nc. Document risk assessment results in [Selection: security and privacy plans; risk assessment report; {{ insert: param, ra-03_odp.02 }} ];\nd. Review risk assessment results [Assignment: frequency];\ne. Disseminate risk assessment results to [Assignment: personnel or roles] ; and\nf. Update the risk assessment [Assignment: frequency] or when there are significant changes to the system, its environment of operation, or other conditions that may impact the security or privacy state of the system.",
    "type": "official"
  },
  "PCI:12.3.1": {
    "standard": "PCI",
    "control": "12.3.1",
    "title": "Requirement 12.3.1",
    "text": "Every requirement that allows flexible frequency is supported by a documented targeted risk analysis.",
    "type": "summary"
  },
  "ISO:A.5.12": {
    "standard": "ISO",
    "control": "A.5.12",
    "title": "Classification of information",
    "text": "Information is classified according to the organization's security needs, based on confidentiality, integrity, availability and relevant stakeholder requirements.",
    "type": "summary"
  },
  "CSF:ID.AM-07": {
    "standard": "CSF",
    "control": "ID.AM-07",
    "title": "Asset Management",
    "text": "Inventories of data and corresponding metadata for designated data types are maintained",
    "type": "official"
  },
  "53:CM-12": {
    "standard": "53",
    "control": "CM-12",
    "title": "Information Location",
    "text": "a. Identify and document the location of [Assignment: information] and the specific system components on which the information is processed and stored;\nb. Identify and document the users who have access to the system and system components where the information is processed and stored; and\nc. Document changes to the location (i.e., system or system components) where the information is processed and stored.",
    "type": "official"
  },
  "PCI:1.2.4": {
    "standard": "PCI",
    "control": "1.2.4",
    "title": "Requirement 1.2.4",
    "text": "Accurate data-flow diagrams show all account data flows across systems and networks and are updated when the environment changes.",
    "type": "summary"
  },
  "PCI:12.5.2": {
    "standard": "PCI",
    "control": "12.5.2",
    "title": "Requirement 12.5.2",
    "text": "PCI DSS scope is documented and confirmed at least once every 12 months and upon significant change to the in-scope environment.",
    "type": "summary"
  },
  "ISO:A.6.3": {
    "standard": "ISO",
    "control": "A.6.3",
    "title": "Information security awareness, education and training",
    "text": "Personnel and relevant parties receive suitable awareness, education and training, with regular updates relevant to their job.",
    "type": "summary"
  },
  "CSF:PR.AT-01": {
    "standard": "CSF",
    "control": "PR.AT-01",
    "title": "Awareness and Training",
    "text": "Personnel are provided with awareness and training so that they possess the knowledge and skills to perform general tasks with cybersecurity risks in mind",
    "type": "official"
  },
  "53:AT-2(3)": {
    "standard": "53",
    "control": "AT-2(3)",
    "title": "Social Engineering and Mining",
    "text": "Provide literacy training on recognizing and reporting potential and actual instances of social engineering and social mining.",
    "type": "official"
  },
  "PCI:12.6.3.1": {
    "standard": "PCI",
    "control": "12.6.3.1",
    "title": "Requirement 12.6.3.1",
    "text": "Security awareness training covers threats and vulnerabilities that could affect the CDE, including phishing and social engineering.",
    "type": "summary"
  },
  "PCI:5.4.1": {
    "standard": "PCI",
    "control": "5.4.1",
    "title": "Requirement 5.4.1",
    "text": "Processes and automated mechanisms detect and protect personnel against phishing attacks.",
    "type": "summary"
  },
  "ISO:A.8.5": {
    "standard": "ISO",
    "control": "A.8.5",
    "title": "Secure authentication",
    "text": "Secure authentication technologies and procedures are implemented according to access restrictions and the access control policy.",
    "type": "summary"
  },
  "CSF:PR.AA-03": {
    "standard": "CSF",
    "control": "PR.AA-03",
    "title": "Identity Management, Authentication, and Access Control",
    "text": "Users, services, and hardware are authenticated",
    "type": "official"
  },
  "53:IA-2(1)": {
    "standard": "53",
    "control": "IA-2(1)",
    "title": "Multi-factor Authentication to Privileged Accounts",
    "text": "Implement multi-factor authentication for access to privileged accounts.",
    "type": "official"
  },
  "PCI:8.4.2": {
    "standard": "PCI",
    "control": "8.4.2",
    "title": "Requirement 8.4.2",
    "text": "MFA is implemented for all non-console access into the CDE.",
    "type": "summary"
  },
  "PCI:8.5.1": {
    "standard": "PCI",
    "control": "8.5.1",
    "title": "Requirement 8.5.1",
    "text": "MFA systems resist replay, cannot be bypassed by any user (including administrators) except by documented, time-limited management exception, use at least two different factor types, and require all factors to succeed before access.",
    "type": "summary"
  },
  "ISO:A.5.18": {
    "standard": "ISO",
    "control": "A.5.18",
    "title": "Access rights",
    "text": "Access rights are provisioned, reviewed, modified and removed in line with the access control policy.",
    "type": "summary"
  },
  "CSF:PR.AA-05": {
    "standard": "CSF",
    "control": "PR.AA-05",
    "title": "Identity Management, Authentication, and Access Control",
    "text": "Access permissions, entitlements, and authorizations are defined in a policy, managed, enforced, and reviewed, and incorporate the principles of least privilege and separation of duties",
    "type": "official"
  },
  "53:AC-6": {
    "standard": "53",
    "control": "AC-6",
    "title": "Least Privilege",
    "text": "Employ the principle of least privilege, allowing only authorized accesses for users (or processes acting on behalf of users) that are necessary to accomplish assigned organizational tasks.",
    "type": "official"
  },
  "53:AC-5": {
    "standard": "53",
    "control": "AC-5",
    "title": "Separation of Duties",
    "text": "a. Identify and document [Assignment: duties of individuals] ; and\nb. Define system access authorizations to support separation of duties.",
    "type": "official"
  },
  "PCI:7.2.4": {
    "standard": "PCI",
    "control": "7.2.4",
    "title": "Requirement 7.2.4",
    "text": "All user accounts and their privileges, including third-party/vendor accounts, are reviewed at least once every six months and inappropriate access is addressed.",
    "type": "summary"
  },
  "PCI:8.2.6": {
    "standard": "PCI",
    "control": "8.2.6",
    "title": "Requirement 8.2.6",
    "text": "Inactive user accounts are removed or disabled within 90 days of inactivity.",
    "type": "summary"
  },
  "ISO:A.8.2": {
    "standard": "ISO",
    "control": "A.8.2",
    "title": "Privileged access rights",
    "text": "The allocation and use of privileged access rights are restricted and managed.",
    "type": "summary"
  },
  "53:AC-6(5)": {
    "standard": "53",
    "control": "AC-6(5)",
    "title": "Privileged Accounts",
    "text": "Restrict privileged accounts on the system to [Assignment: personnel or roles].",
    "type": "official"
  },
  "PCI:8.6.1": {
    "standard": "PCI",
    "control": "8.6.1",
    "title": "Requirement 8.6.1",
    "text": "System or application accounts that can be used for interactive login are prevented from doing so unless needed under exception, time-limited, approved and attributable to an individual.",
    "type": "summary"
  },
  "ISO:A.5.17": {
    "standard": "ISO",
    "control": "A.5.17",
    "title": "Authentication information",
    "text": "Allocation and management of authentication information (passwords, keys, tokens) is controlled, including guidance to users on handling it.",
    "type": "summary"
  },
  "CSF:PR.AA-01": {
    "standard": "CSF",
    "control": "PR.AA-01",
    "title": "Identity Management, Authentication, and Access Control",
    "text": "Identities and credentials for authorized users, services, and hardware are managed by the organization",
    "type": "official"
  },
  "53:IA-5(1)": {
    "standard": "53",
    "control": "IA-5(1)",
    "title": "Password-based Authentication",
    "text": "For password-based authentication:\n(a) Maintain a list of commonly-used, expected, or compromised passwords and update the list [Assignment: frequency] and when organizational passwords are suspected to have been compromised directly or indirectly;\n(b) Verify, when users create or update passwords, that the passwords are not found on the list of commonly-used, expected, or compromised passwords in IA-5(1)(a);\n(c) Transmit passwords only over cryptographically-protected channels;\n(d) Store passwords using an approved salted key derivation function, preferably using a keyed hash;\n(e) Require immediate selection of a new password upon account recovery;\n(f) Allow user selection of long passwords and passphrases, including spaces and all printable characters;\n(g) Employ automated tools to assist the user in selecting strong password authenticators; and\n(h) Enforce the following composition and complexity rules: [Assignment: composition and complexity rules].",
    "type": "official"
  },
  "PCI:8.3.6": {
    "standard": "PCI",
    "control": "8.3.6",
    "title": "Requirement 8.3.6",
    "text": "Passwords used as an authentication factor have at least 12 characters (8 only if the system cannot support 12) and contain both numeric and alphabetic characters.",
    "type": "summary"
  },
  "PCI:8.3.4": {
    "standard": "PCI",
    "control": "8.3.4",
    "title": "Requirement 8.3.4",
    "text": "Invalid authentication attempts are limited: lock-out after no more than 10 attempts, for at least 30 minutes or until the user's identity is confirmed.",
    "type": "summary"
  },
  "PCI:8.2.8": {
    "standard": "PCI",
    "control": "8.2.8",
    "title": "Requirement 8.2.8",
    "text": "A session idle for more than 15 minutes requires the user to re-authenticate.",
    "type": "summary"
  },
  "ISO:A.7.2": {
    "standard": "ISO",
    "control": "A.7.2",
    "title": "Physical entry",
    "text": "Secure areas are protected by appropriate entry controls and access points.",
    "type": "summary"
  },
  "CSF:PR.AA-06": {
    "standard": "CSF",
    "control": "PR.AA-06",
    "title": "Identity Management, Authentication, and Access Control",
    "text": "Physical access to assets is managed, monitored, and enforced commensurate with risk",
    "type": "official"
  },
  "53:PE-3": {
    "standard": "53",
    "control": "PE-3",
    "title": "Physical Access Control",
    "text": "a. Enforce physical access authorizations at [Assignment: entry and exit points] by:\n  1. Verifying individual access authorizations before granting access to the facility; and\n  2. Controlling ingress and egress to the facility using [Selection (one or more): {{ insert: param, pe-03_odp.03 }} ; guards];\nb. Maintain physical access audit logs for [Assignment: entry or exit points];\nc. Control access to areas within the facility designated as publicly accessible by implementing the following controls: [Assignment: physical access controls];\nd. Escort visitors and control visitor activity [Assignment: circumstances];\ne. Secure keys, combinations, and other physical access devices;\nf. Inventory [Assignment: physical access devices] every [Assignment: frequency] ; and\ng. Change combinations and keys [Assignment: organization-defined frequency] and/or when keys are lost, combinations are compromised, or when individuals possessing the keys or combinations are transferred or terminated.",
    "type": "official"
  },
  "PCI:9.2.1.1": {
    "standard": "PCI",
    "control": "9.2.1.1",
    "title": "Requirement 9.2.1.1",
    "text": "Individual physical access to sensitive areas in the CDE is monitored with video cameras and/or physical access control mechanisms, and the data is reviewed and retained.",
    "type": "summary"
  },
  "53:IA-5(7)": {
    "standard": "53",
    "control": "IA-5(7)",
    "title": "No Embedded Unencrypted Static Authenticators",
    "text": "Ensure that unencrypted static authenticators are not embedded in applications or other forms of static storage.",
    "type": "official"
  },
  "PCI:8.6.2": {
    "standard": "PCI",
    "control": "8.6.2",
    "title": "Requirement 8.6.2",
    "text": "Passwords for application and system accounts that can be used interactively are not hard-coded in scripts, configuration files or custom source code.",
    "type": "summary"
  },
  "ISO:A.8.22": {
    "standard": "ISO",
    "control": "A.8.22",
    "title": "Segregation of networks",
    "text": "Groups of information services, users and systems are segregated in the organization's networks.",
    "type": "summary"
  },
  "CSF:PR.IR-01": {
    "standard": "CSF",
    "control": "PR.IR-01",
    "title": "Technology Infrastructure Resilience",
    "text": "Networks and environments are protected from unauthorized logical access and usage",
    "type": "official"
  },
  "53:SC-7": {
    "standard": "53",
    "control": "SC-7",
    "title": "Boundary Protection",
    "text": "a. Monitor and control communications at the external managed interfaces to the system and at key internal managed interfaces within the system;\nb. Implement subnetworks for publicly accessible system components that are [Selection: physically; logically] separated from internal organizational networks; and\nc. Connect to external networks or systems only through managed interfaces consisting of boundary protection devices arranged in accordance with an organizational security and privacy architecture.",
    "type": "official"
  },
  "PCI:1.3.1": {
    "standard": "PCI",
    "control": "1.3.1",
    "title": "Requirement 1.3.1",
    "text": "Inbound traffic to the cardholder data environment (CDE) is limited to what is necessary; all other traffic is specifically denied.",
    "type": "summary"
  },
  "PCI:1.2.7": {
    "standard": "PCI",
    "control": "1.2.7",
    "title": "Requirement 1.2.7",
    "text": "NSC configurations are reviewed at least once every six months to confirm they are still relevant and effective.",
    "type": "summary"
  },
  "PCI:11.4.5": {
    "standard": "PCI",
    "control": "11.4.5",
    "title": "Requirement 11.4.5",
    "text": "Where segmentation isolates the CDE, segmentation controls are penetration-tested at least once every 12 months and after changes to them.",
    "type": "summary"
  },
  "ISO:A.8.20": {
    "standard": "ISO",
    "control": "A.8.20",
    "title": "Networks security",
    "text": "Networks and network devices are secured, managed and controlled to protect information in systems and applications.",
    "type": "summary"
  },
  "53:IA-3": {
    "standard": "53",
    "control": "IA-3",
    "title": "Device Identification and Authentication",
    "text": "Uniquely identify and authenticate [Assignment: devices and/or types of devices] before establishing a [Selection (one or more): local; remote; network] connection.",
    "type": "official"
  },
  "PCI:2.2.1": {
    "standard": "PCI",
    "control": "2.2.1",
    "title": "Requirement 2.2.1",
    "text": "Configuration standards are developed, implemented and maintained for all system components, address known vulnerabilities and are consistent with industry-accepted hardening standards.",
    "type": "summary"
  },
  "ISO:A.8.6": {
    "standard": "ISO",
    "control": "A.8.6",
    "title": "Capacity management",
    "text": "Resource use is monitored and adjusted in line with current and expected capacity requirements.",
    "type": "summary"
  },
  "CSF:PR.IR-04": {
    "standard": "CSF",
    "control": "PR.IR-04",
    "title": "Technology Infrastructure Resilience",
    "text": "Adequate resource capacity to ensure availability is maintained",
    "type": "official"
  },
  "53:SC-5": {
    "standard": "53",
    "control": "SC-5",
    "title": "Denial-of-service Protection",
    "text": "a. [Selection: protect against; limit] the effects of the following types of denial-of-service events: [Assignment: types of denial-of-service events] ; and\nb. Employ the following controls to achieve the denial-of-service objective: [Assignment: controls by type of denial-of-service event].",
    "type": "official"
  },
  "PCI:6.4.2": {
    "standard": "PCI",
    "control": "6.4.2",
    "title": "Requirement 6.4.2",
    "text": "Public-facing web applications are protected by an automated technical solution (such as a web application firewall) that continually detects and prevents web-based attacks.",
    "type": "summary"
  },
  "ISO:A.6.7": {
    "standard": "ISO",
    "control": "A.6.7",
    "title": "Remote working",
    "text": "Security measures protect information accessed, processed or stored when personnel work outside the organization's premises.",
    "type": "summary"
  },
  "53:AC-18(1)": {
    "standard": "53",
    "control": "AC-18(1)",
    "title": "Authentication and Encryption",
    "text": "Protect wireless access to the system using authentication of [Selection (one or more): users; devices] and encryption.",
    "type": "official"
  },
  "PCI:11.2.1": {
    "standard": "PCI",
    "control": "11.2.1",
    "title": "Requirement 11.2.1",
    "text": "Authorized and unauthorized wireless access points are managed: their presence is tested for and all are detected and identified at least every three months.",
    "type": "summary"
  },
  "ISO:A.8.16": {
    "standard": "ISO",
    "control": "A.8.16",
    "title": "Monitoring activities",
    "text": "Networks, systems and applications are monitored for anomalous behaviour, and appropriate action is taken to evaluate potential incidents.",
    "type": "summary"
  },
  "CSF:DE.CM-01": {
    "standard": "CSF",
    "control": "DE.CM-01",
    "title": "Continuous Monitoring",
    "text": "Networks and network services are monitored to find potentially adverse events",
    "type": "official"
  },
  "53:SI-4": {
    "standard": "53",
    "control": "SI-4",
    "title": "System Monitoring",
    "text": "a. Monitor the system to detect:\n  1. Attacks and indicators of potential attacks in accordance with the following monitoring objectives: [Assignment: monitoring objectives] ; and\n  2. Unauthorized local, network, and remote connections;\nb. Identify unauthorized use of the system through the following techniques and methods: [Assignment: techniques and methods];\nc. Invoke internal monitoring capabilities or deploy monitoring devices:\n  1. Strategically within the system to collect organization-determined essential information; and\n  2. At ad hoc locations within the system to track specific types of transactions of interest to the organization;\nd. Analyze detected events and anomalies;\ne. Adjust the level of system monitoring activity when there is a change in risk to organizational operations and assets, individuals, other organizations, or the Nation;\nf. Obtain legal opinion regarding system monitoring activities; and\ng. Provide [Assignment: system monitoring information] to [Assignment: personnel or roles] [Selection (one or more): as needed; {{ insert: param, si-04_odp.06 }} ].",
    "type": "official"
  },
  "PCI:11.5.1": {
    "standard": "PCI",
    "control": "11.5.1",
    "title": "Requirement 11.5.1",
    "text": "Intrusion-detection and/or intrusion-prevention techniques monitor traffic at the CDE perimeter and critical points, alert personnel, and are kept up to date.",
    "type": "summary"
  },
  "ISO:A.5.9": {
    "standard": "ISO",
    "control": "A.5.9",
    "title": "Inventory of information and other associated assets",
    "text": "An inventory of information and associated assets, including their owners, is developed and kept up to date.",
    "type": "summary"
  },
  "CSF:ID.AM-01": {
    "standard": "CSF",
    "control": "ID.AM-01",
    "title": "Asset Management",
    "text": "Inventories of hardware managed by the organization are maintained",
    "type": "official"
  },
  "53:CM-8": {
    "standard": "53",
    "control": "CM-8",
    "title": "System Component Inventory",
    "text": "a. Develop and document an inventory of system components that:\n  1. Accurately reflects the system;\n  2. Includes all components within the system;\n  3. Does not include duplicate accounting of components or components assigned to any other system;\n  4. Is at the level of granularity deemed necessary for tracking and reporting; and\n  5. Includes the following information to achieve system component accountability: [Assignment: information] ; and\nb. Review and update the system component inventory [Assignment: frequency].",
    "type": "official"
  },
  "PCI:12.5.1": {
    "standard": "PCI",
    "control": "12.5.1",
    "title": "Requirement 12.5.1",
    "text": "An inventory of in-scope system components, with a description of function/use, is maintained and kept current.",
    "type": "summary"
  },
  "PCI:12.3.4": {
    "standard": "PCI",
    "control": "12.3.4",
    "title": "Requirement 12.3.4",
    "text": "Hardware and software technologies in use are reviewed at least once every 12 months, including vendor support and end-of-life plans.",
    "type": "summary"
  },
  "ISO:A.8.8": {
    "standard": "ISO",
    "control": "A.8.8",
    "title": "Management of technical vulnerabilities",
    "text": "Information about technical vulnerabilities is obtained, exposure is evaluated and appropriate measures are taken.",
    "type": "summary"
  },
  "CSF:ID.RA-01": {
    "standard": "CSF",
    "control": "ID.RA-01",
    "title": "Risk Assessment",
    "text": "Vulnerabilities in assets are identified, validated, and recorded",
    "type": "official"
  },
  "53:RA-5": {
    "standard": "53",
    "control": "RA-5",
    "title": "Vulnerability Monitoring and Scanning",
    "text": "a. Monitor and scan for vulnerabilities in the system and hosted applications [Assignment: organization-defined frequency and/or randomly in accordance with organization-defined process] and when new vulnerabilities potentially affecting the system are identified and reported;\nb. Employ vulnerability monitoring tools and techniques that facilitate interoperability among tools and automate parts of the vulnerability management process by using standards for:\n  1. Enumerating platforms, software flaws, and improper configurations;\n  2. Formatting checklists and test procedures; and\n  3. Measuring vulnerability impact;\nc. Analyze vulnerability scan reports and results from vulnerability monitoring;\nd. Remediate legitimate vulnerabilities [Assignment: response times] in accordance with an organizational assessment of risk;\ne. Share information obtained from the vulnerability monitoring process and control assessments with [Assignment: personnel or roles] to help eliminate similar vulnerabilities in other systems; and\nf. Employ vulnerability monitoring tools that include the capability to readily update the vulnerabilities to be scanned.",
    "type": "official"
  },
  "PCI:6.3.3": {
    "standard": "PCI",
    "control": "6.3.3",
    "title": "Requirement 6.3.3",
    "text": "Applicable security patches are installed: patches for critical vulnerabilities within one month of release, others within a time frame the entity defines.",
    "type": "summary"
  },
  "PCI:11.3.1": {
    "standard": "PCI",
    "control": "11.3.1",
    "title": "Requirement 11.3.1",
    "text": "Internal vulnerability scans run at least once every three months; high-risk and critical findings are resolved and rescanned.",
    "type": "summary"
  },
  "PCI:11.3.2": {
    "standard": "PCI",
    "control": "11.3.2",
    "title": "Requirement 11.3.2",
    "text": "External vulnerability scans run at least once every three months by a PCI SSC Approved Scanning Vendor, with rescans until passing.",
    "type": "summary"
  },
  "ISO:A.8.9": {
    "standard": "ISO",
    "control": "A.8.9",
    "title": "Configuration management",
    "text": "Configurations, including security configurations, of hardware, software, services and networks are established, documented, implemented, monitored and reviewed.",
    "type": "summary"
  },
  "CSF:PR.PS-01": {
    "standard": "CSF",
    "control": "PR.PS-01",
    "title": "Platform Security",
    "text": "Configuration management practices are established and applied",
    "type": "official"
  },
  "53:CM-6": {
    "standard": "53",
    "control": "CM-6",
    "title": "Configuration Settings",
    "text": "a. Establish and document configuration settings for components employed within the system that reflect the most restrictive mode consistent with operational requirements using [Assignment: common secure configurations];\nb. Implement the configuration settings;\nc. Identify, document, and approve any deviations from established configuration settings for [Assignment: system components] based on [Assignment: operational requirements] ; and\nd. Monitor and control changes to the configuration settings in accordance with organizational policies and procedures.",
    "type": "official"
  },
  "PCI:2.2.2": {
    "standard": "PCI",
    "control": "2.2.2",
    "title": "Requirement 2.2.2",
    "text": "Vendor default accounts are managed: default passwords are changed if the account is used; otherwise the account is removed or disabled.",
    "type": "summary"
  },
  "ISO:A.8.29": {
    "standard": "ISO",
    "control": "A.8.29",
    "title": "Security testing in development and acceptance",
    "text": "Security testing processes are defined and implemented in the development life cycle.",
    "type": "summary"
  },
  "53:CA-8": {
    "standard": "53",
    "control": "CA-8",
    "title": "Penetration Testing",
    "text": "Conduct penetration testing [Assignment: frequency] on [Assignment: system(s) or system components].",
    "type": "official"
  },
  "PCI:11.4.2": {
    "standard": "PCI",
    "control": "11.4.2",
    "title": "Requirement 11.4.2",
    "text": "Internal penetration testing is performed at least once every 12 months and after significant changes, and exploitable findings are corrected and retested.",
    "type": "summary"
  },
  "PCI:11.4.3": {
    "standard": "PCI",
    "control": "11.4.3",
    "title": "Requirement 11.4.3",
    "text": "External penetration testing is performed at least once every 12 months and after significant changes, and exploitable findings are corrected and retested.",
    "type": "summary"
  },
  "PCI:6.2.4": {
    "standard": "PCI",
    "control": "6.2.4",
    "title": "Requirement 6.2.4",
    "text": "Software engineering techniques prevent or mitigate common attacks in bespoke and custom software (for example injection, data-structure, cryptographic-misuse, business-logic and access-control-bypass attacks).",
    "type": "summary"
  },
  "ISO:A.8.7": {
    "standard": "ISO",
    "control": "A.8.7",
    "title": "Protection against malware",
    "text": "Protection against malware is implemented and supported by appropriate user awareness.",
    "type": "summary"
  },
  "53:SI-3": {
    "standard": "53",
    "control": "SI-3",
    "title": "Malicious Code Protection",
    "text": "a. Implement [Selection (one or more): signature-based; non-signature-based] malicious code protection mechanisms at system entry and exit points to detect and eradicate malicious code;\nb. Automatically update malicious code protection mechanisms as new releases are available in accordance with organizational configuration management policy and procedures;\nc. Configure malicious code protection mechanisms to:\n  1. Perform periodic scans of the system [Assignment: frequency] and real-time scans of files from external sources at [Selection (one or more): endpoint; network entry and exit points] as the files are downloaded, opened, or executed in accordance with organizational policy; and\n  2. [Selection (one or more): block malicious code; quarantine malicious code; take {{ insert: param, si-03_odp.05 }} ] ; and send alert to [Assignment: personnel or roles] in response to malicious code detection; and\nd. Address the receipt of false positives during malicious code detection and eradication and the resulting potential impact on the availability of the system.",
    "type": "official"
  },
  "53:CM-7(5)": {
    "standard": "53",
    "control": "CM-7(5)",
    "title": "Authorized Software — Allow-by-exception",
    "text": "(a) Identify [Assignment: software programs];\n(b) Employ a deny-all, permit-by-exception policy to allow the execution of authorized software programs on the system; and\n(c) Review and update the list of authorized software programs [Assignment: frequency].",
    "type": "official"
  },
  "PCI:5.2.1": {
    "standard": "PCI",
    "control": "5.2.1",
    "title": "Requirement 5.2.1",
    "text": "An anti-malware solution is deployed on all system components, except those that periodic evaluations show are not at risk from malware.",
    "type": "summary"
  },
  "PCI:5.2.3": {
    "standard": "PCI",
    "control": "5.2.3",
    "title": "Requirement 5.2.3",
    "text": "System components judged not at risk from malware are re-evaluated periodically.",
    "type": "summary"
  },
  "PCI:5.3.1": {
    "standard": "PCI",
    "control": "5.3.1",
    "title": "Requirement 5.3.1",
    "text": "The anti-malware solution is kept current through automatic updates.",
    "type": "summary"
  },
  "ISO:A.8.24": {
    "standard": "ISO",
    "control": "A.8.24",
    "title": "Use of cryptography",
    "text": "Rules for the effective use of cryptography, including cryptographic key management, are defined and implemented.",
    "type": "summary"
  },
  "53:SC-28(1)": {
    "standard": "53",
    "control": "SC-28(1)",
    "title": "Cryptographic Protection",
    "text": "Implement cryptographic mechanisms to prevent unauthorized disclosure and modification of the following information at rest on [Assignment: system components or media]: [Assignment: information].",
    "type": "official"
  },
  "PCI:3.2.1": {
    "standard": "PCI",
    "control": "3.2.1",
    "title": "Requirement 3.2.1",
    "text": "Account data storage is kept to a minimum through retention and disposal policies, including a periodic (at least quarterly) process to securely delete data beyond its retention period.",
    "type": "summary"
  },
  "PCI:3.3.1": {
    "standard": "PCI",
    "control": "3.3.1",
    "title": "Requirement 3.3.1",
    "text": "Sensitive authentication data (full track, card verification code, PIN/PIN block) is not stored after authorization, even if encrypted, and is rendered unrecoverable once authorization completes.",
    "type": "summary"
  },
  "PCI:3.5.1": {
    "standard": "PCI",
    "control": "3.5.1",
    "title": "Requirement 3.5.1",
    "text": "PAN is rendered unreadable anywhere it is stored, using keyed one-way hashes of the entire PAN, truncation, index tokens, or strong cryptography with associated key management.",
    "type": "summary"
  },
  "PCI:3.5.1.2": {
    "standard": "PCI",
    "control": "3.5.1.2",
    "title": "Requirement 3.5.1.2",
    "text": "Disk- or partition-level encryption may render PAN unreadable only on removable media, or when complemented by another mechanism that meets Requirement 3.5.1.",
    "type": "summary"
  },
  "ISO:A.8.11": {
    "standard": "ISO",
    "control": "A.8.11",
    "title": "Data masking",
    "text": "Data masking is used in line with the access control policy, business requirements and applicable law.",
    "type": "summary"
  },
  "53:SA-3(2)": {
    "standard": "53",
    "control": "SA-3(2)",
    "title": "Use of Live or Operational Data",
    "text": "(a) Approve, document, and control the use of live data in preproduction environments for the system, system component, or system service; and\n(b) Protect preproduction environments for the system, system component, or system service at the same impact or classification level as any live data in use within the preproduction environments.",
    "type": "official"
  },
  "PCI:3.4.1": {
    "standard": "PCI",
    "control": "3.4.1",
    "title": "Requirement 3.4.1",
    "text": "PAN is masked when displayed so that, at most, the BIN and last four digits are visible, except to personnel with a documented legitimate business need.",
    "type": "summary"
  },
  "PCI:6.5.5": {
    "standard": "PCI",
    "control": "6.5.5",
    "title": "Requirement 6.5.5",
    "text": "Live PANs are not used in pre-production environments unless those environments are in the CDE and fully protected.",
    "type": "summary"
  },
  "PCI:6.5.6": {
    "standard": "PCI",
    "control": "6.5.6",
    "title": "Requirement 6.5.6",
    "text": "Test data and test accounts are removed from system components before the system goes into production.",
    "type": "summary"
  },
  "CSF:PR.DS-01": {
    "standard": "CSF",
    "control": "PR.DS-01",
    "title": "Data Security",
    "text": "The confidentiality, integrity, and availability of data-at-rest are protected",
    "type": "official"
  },
  "53:SC-28": {
    "standard": "53",
    "control": "SC-28",
    "title": "Protection of Information at Rest",
    "text": "Protect the [Selection (one or more): confidentiality; integrity] of the following information at rest: [Assignment: information at rest].",
    "type": "official"
  },
  "53:SC-13": {
    "standard": "53",
    "control": "SC-13",
    "title": "Cryptographic Protection",
    "text": "a. Determine the [Assignment: cryptographic uses] ; and\nb. Implement the following types of cryptography required for each specified cryptographic use: [Assignment: types of cryptography].",
    "type": "official"
  },
  "ISO:A.7.14": {
    "standard": "ISO",
    "control": "A.7.14",
    "title": "Secure disposal or re-use of equipment",
    "text": "Equipment containing storage media is checked so that sensitive data and licensed software are removed or securely overwritten before disposal or re-use.",
    "type": "summary"
  },
  "ISO:A.8.10": {
    "standard": "ISO",
    "control": "A.8.10",
    "title": "Information deletion",
    "text": "Information stored in systems, devices or other media is deleted when no longer required.",
    "type": "summary"
  },
  "53:MP-6": {
    "standard": "53",
    "control": "MP-6",
    "title": "Media Sanitization",
    "text": "a. Sanitize [Assignment: organization-defined system media] prior to disposal, release out of organizational control, or release for reuse using [Assignment: organization-defined sanitization techniques and procedures] ; and\nb. Employ sanitization mechanisms with the strength and integrity commensurate with the security category or classification of the information.",
    "type": "official"
  },
  "PCI:9.4.7": {
    "standard": "PCI",
    "control": "9.4.7",
    "title": "Requirement 9.4.7",
    "text": "Electronic media with cardholder data are destroyed or rendered unrecoverable when no longer needed for business or legal reasons.",
    "type": "summary"
  },
  "PCI:9.4.6": {
    "standard": "PCI",
    "control": "9.4.6",
    "title": "Requirement 9.4.6",
    "text": "Hard-copy materials with cardholder data are destroyed (for example cross-cut shredding) when no longer needed for business or legal reasons.",
    "type": "summary"
  },
  "ISO:A.8.12": {
    "standard": "ISO",
    "control": "A.8.12",
    "title": "Data leakage prevention",
    "text": "Data leakage prevention measures are applied to systems, networks and devices that process, store or transmit sensitive information.",
    "type": "summary"
  },
  "CSF:PR.DS-02": {
    "standard": "CSF",
    "control": "PR.DS-02",
    "title": "Data Security",
    "text": "The confidentiality, integrity, and availability of data-in-transit are protected",
    "type": "official"
  },
  "53:SC-7(10)": {
    "standard": "53",
    "control": "SC-7(10)",
    "title": "Prevent Exfiltration",
    "text": "(a) Prevent the exfiltration of information; and\n(b) Conduct exfiltration tests [Assignment: frequency].",
    "type": "official"
  },
  "PCI:12.10.7": {
    "standard": "PCI",
    "control": "12.10.7",
    "title": "Requirement 12.10.7",
    "text": "Incident response procedures are initiated whenever stored PAN is found anywhere it is not expected.",
    "type": "summary"
  },
  "53:SC-8(1)": {
    "standard": "53",
    "control": "SC-8(1)",
    "title": "Cryptographic Protection",
    "text": "Implement cryptographic mechanisms to [Selection (one or more): prevent unauthorized disclosure of information; detect changes to information] during transmission.",
    "type": "official"
  },
  "PCI:4.2.1": {
    "standard": "PCI",
    "control": "4.2.1",
    "title": "Requirement 4.2.1",
    "text": "Strong cryptography protects PAN over open, public networks: only trusted keys and certificates are accepted, certificates are checked for expiry and revocation, only secure protocol versions are supported (no fallback), and encryption strength fits the method.",
    "type": "summary"
  },
  "PCI:12.3.3": {
    "standard": "PCI",
    "control": "12.3.3",
    "title": "Requirement 12.3.3",
    "text": "Cryptographic cipher suites and protocols in use are documented and reviewed at least once every 12 months.",
    "type": "summary"
  },
  "53:SC-17": {
    "standard": "53",
    "control": "SC-17",
    "title": "Public Key Infrastructure Certificates",
    "text": "a. Issue public key certificates under an [Assignment: certificate policy] or obtain public key certificates from an approved service provider; and\nb. Include only approved trust anchors in trust stores or certificate stores managed by the organization.",
    "type": "official"
  },
  "PCI:4.2.1.1": {
    "standard": "PCI",
    "control": "4.2.1.1",
    "title": "Requirement 4.2.1.1",
    "text": "An inventory of the entity's trusted keys and certificates used to protect PAN in transmission is maintained.",
    "type": "summary"
  },
  "53:SC-12": {
    "standard": "53",
    "control": "SC-12",
    "title": "Cryptographic Key Establishment and Management",
    "text": "Establish and manage cryptographic keys when cryptography is employed within the system in accordance with the following key management requirements: [Assignment: requirements].",
    "type": "official"
  },
  "PCI:3.6.1": {
    "standard": "PCI",
    "control": "3.6.1",
    "title": "Requirement 3.6.1",
    "text": "Procedures protect keys used for stored account data: access limited to the fewest custodians, key-encrypting keys at least as strong as data-encrypting keys and stored separately, keys kept in the fewest possible locations.",
    "type": "summary"
  },
  "PCI:3.7.1": {
    "standard": "PCI",
    "control": "3.7.1",
    "title": "Requirement 3.7.1",
    "text": "Key-management procedures cover the generation of strong cryptographic keys.",
    "type": "summary"
  },
  "PCI:3.7.4": {
    "standard": "PCI",
    "control": "3.7.4",
    "title": "Requirement 3.7.4",
    "text": "Key-management procedures cover changing keys at the end of their defined cryptoperiod.",
    "type": "summary"
  },
  "PCI:3.7.6": {
    "standard": "PCI",
    "control": "3.7.6",
    "title": "Requirement 3.7.6",
    "text": "Manual clear-text key-management operations are performed under split knowledge and dual control.",
    "type": "summary"
  },
  "ISO:A.5.14": {
    "standard": "ISO",
    "control": "A.5.14",
    "title": "Information transfer",
    "text": "Rules, procedures or agreements are in place for every type of information transfer, inside the organization and with other parties.",
    "type": "summary"
  },
  "53:AU-10": {
    "standard": "53",
    "control": "AU-10",
    "title": "Non-repudiation",
    "text": "Provide irrefutable evidence that an individual (or process acting on behalf of an individual) has performed [Assignment: actions].",
    "type": "official"
  },
  "ISO:A.8.21": {
    "standard": "ISO",
    "control": "A.8.21",
    "title": "Security of network services",
    "text": "Security mechanisms, service levels and requirements of network services are identified, implemented and monitored.",
    "type": "summary"
  },
  "53:AC-17(2)": {
    "standard": "53",
    "control": "AC-17(2)",
    "title": "Protection of Confidentiality and Integrity Using Encryption",
    "text": "Implement cryptographic mechanisms to protect the confidentiality and integrity of remote access sessions.",
    "type": "official"
  },
  "ISO:A.8.15": {
    "standard": "ISO",
    "control": "A.8.15",
    "title": "Logging",
    "text": "Logs recording activities, exceptions, faults and other relevant events are produced, stored, protected and analysed.",
    "type": "summary"
  },
  "ISO:A.8.17": {
    "standard": "ISO",
    "control": "A.8.17",
    "title": "Clock synchronization",
    "text": "Clocks of information processing systems are synchronized to approved time sources.",
    "type": "summary"
  },
  "53:AU-9": {
    "standard": "53",
    "control": "AU-9",
    "title": "Protection of Audit Information",
    "text": "a. Protect audit information and audit logging tools from unauthorized access, modification, and deletion; and\nb. Alert [Assignment: personnel or roles] upon detection of unauthorized access, modification, or deletion of audit information.",
    "type": "official"
  },
  "PCI:10.4.1": {
    "standard": "PCI",
    "control": "10.4.1",
    "title": "Requirement 10.4.1",
    "text": "Security events and logs of CDE and critical components are reviewed at least once daily.",
    "type": "summary"
  },
  "PCI:10.5.1": {
    "standard": "PCI",
    "control": "10.5.1",
    "title": "Requirement 10.5.1",
    "text": "Audit log history is retained for at least 12 months, with at least the most recent three months immediately available for analysis.",
    "type": "summary"
  },
  "PCI:10.6.1": {
    "standard": "PCI",
    "control": "10.6.1",
    "title": "Requirement 10.6.1",
    "text": "System clocks are synchronized using time-synchronization technology.",
    "type": "summary"
  },
  "ISO:A.8.18": {
    "standard": "ISO",
    "control": "A.8.18",
    "title": "Use of privileged utility programs",
    "text": "Utility programs able to override system and application controls are restricted and tightly controlled.",
    "type": "summary"
  },
  "CSF:PR.DS-10": {
    "standard": "CSF",
    "control": "PR.DS-10",
    "title": "Data Security",
    "text": "The confidentiality, integrity, and availability of data-in-use are protected",
    "type": "official"
  },
  "53:SI-16": {
    "standard": "53",
    "control": "SI-16",
    "title": "Memory Protection",
    "text": "Implement the following controls to protect the system memory from unauthorized code execution: [Assignment: controls].",
    "type": "official"
  },
  "53:SC-39": {
    "standard": "53",
    "control": "SC-39",
    "title": "Process Isolation",
    "text": "Maintain a separate execution domain for each executing system process.",
    "type": "official"
  },
  "ISO:A.8.27": {
    "standard": "ISO",
    "control": "A.8.27",
    "title": "Secure system architecture and engineering principles",
    "text": "Principles for engineering secure systems are established, documented, maintained and applied to all development activities.",
    "type": "summary"
  },
  "53:SC-4": {
    "standard": "53",
    "control": "SC-4",
    "title": "Information in Shared System Resources",
    "text": "Prevent unauthorized and unintended information transfer via shared system resources.",
    "type": "official"
  },
  "ISO:A.8.26": {
    "standard": "ISO",
    "control": "A.8.26",
    "title": "Application security requirements",
    "text": "Security requirements are identified, specified and approved when developing or acquiring applications.",
    "type": "summary"
  },
  "53:SI-7": {
    "standard": "53",
    "control": "SI-7",
    "title": "Software, Firmware, and Information Integrity",
    "text": "a. Employ integrity verification tools to detect unauthorized changes to the following software, firmware, and information: [Assignment: organization-defined software, firmware, and information] ; and\nb. Take the following actions when unauthorized changes to the software, firmware, and information are detected: [Assignment: organization-defined actions].",
    "type": "official"
  },
  "PCI:6.4.3": {
    "standard": "PCI",
    "control": "6.4.3",
    "title": "Requirement 6.4.3",
    "text": "Every payment-page script executed in the consumer's browser is authorized, has its integrity assured, and is listed in an inventory with a written justification.",
    "type": "summary"
  },
  "PCI:11.6.1": {
    "standard": "PCI",
    "control": "11.6.1",
    "title": "Requirement 11.6.1",
    "text": "A change- and tamper-detection mechanism alerts personnel to unauthorized modification of security-impacting HTTP headers and script contents of payment pages as received by the consumer browser.",
    "type": "summary"
  },
  "ISO:A.5.24": {
    "standard": "ISO",
    "control": "A.5.24",
    "title": "Information security incident management planning and preparation",
    "text": "Incident management is planned and prepared by defining, establishing and communicating processes, roles and responsibilities.",
    "type": "summary"
  },
  "CSF:RS.MA-01": {
    "standard": "CSF",
    "control": "RS.MA-01",
    "title": "Incident Management",
    "text": "The incident response plan is executed in coordination with relevant third parties once an incident is declared",
    "type": "official"
  },
  "53:IR-8": {
    "standard": "53",
    "control": "IR-8",
    "title": "Incident Response Plan",
    "text": "a. Develop an incident response plan that:\n  1. Provides the organization with a roadmap for implementing its incident response capability;\n  2. Describes the structure and organization of the incident response capability;\n  3. Provides a high-level approach for how the incident response capability fits into the overall organization;\n  4. Meets the unique requirements of the organization, which relate to mission, size, structure, and functions;\n  5. Defines reportable incidents;\n  6. Provides metrics for measuring the incident response capability within the organization;\n  7. Defines the resources and management support needed to effectively maintain and mature an incident response capability;\n  8. Addresses the sharing of incident information;\n  9. Is reviewed and approved by [Assignment: personnel or roles] [Assignment: frequency] ; and\n  10. Explicitly designates responsibility for incident response to [Assignment: entities, personnel, or roles].\nb. Distribute copies of the incident response plan to [Assignment: incident response personnel];\nc. Update the incident response plan to address system and organizational changes or problems encountered during plan implementation, execution, or testing;\nd. Communicate incident response plan changes to [Assignment: organization-defined incident response personnel (identified by name and/or by role) and organizational elements] ; and\ne. Protect the incident response plan from unauthorized disclosure and modification.",
    "type": "official"
  },
  "PCI:12.10.1": {
    "standard": "PCI",
    "control": "12.10.1",
    "title": "Requirement 12.10.1",
    "text": "An incident response plan is ready to activate, covering roles, communication (including payment brands and acquirers), response procedures, business recovery and continuity, backups, legal reporting and critical components.",
    "type": "summary"
  },
  "PCI:12.10.2": {
    "standard": "PCI",
    "control": "12.10.2",
    "title": "Requirement 12.10.2",
    "text": "The incident response plan is reviewed, updated and tested at least once every 12 months.",
    "type": "summary"
  },
  "PCI:12.10.3": {
    "standard": "PCI",
    "control": "12.10.3",
    "title": "Requirement 12.10.3",
    "text": "Specific personnel are designated to be available 24/7 to respond to suspected or confirmed incidents.",
    "type": "summary"
  },
  "ISO:A.8.13": {
    "standard": "ISO",
    "control": "A.8.13",
    "title": "Information backup",
    "text": "Backup copies of information, software and systems are maintained and regularly tested according to an agreed backup policy.",
    "type": "summary"
  },
  "CSF:RC.RP-03": {
    "standard": "CSF",
    "control": "RC.RP-03",
    "title": "Incident Recovery Plan Execution",
    "text": "The integrity of backups and other restoration assets is verified before using them for restoration",
    "type": "official"
  },
  "53:CP-9": {
    "standard": "53",
    "control": "CP-9",
    "title": "System Backup",
    "text": "a. Conduct backups of user-level information contained in [Assignment: system components] [Assignment: frequency];\nb. Conduct backups of system-level information contained in the system [Assignment: frequency];\nc. Conduct backups of system documentation, including security- and privacy-related documentation [Assignment: frequency] ; and\nd. Protect the confidentiality, integrity, and availability of backup information.",
    "type": "official"
  },
  "53:CP-9(1)": {
    "standard": "53",
    "control": "CP-9(1)",
    "title": "Testing for Reliability and Integrity",
    "text": "Test backup information [Assignment: organization-defined frequency] to verify media reliability and information integrity.",
    "type": "official"
  },
  "PCI:9.4.1.1": {
    "standard": "PCI",
    "control": "9.4.1.1",
    "title": "Requirement 9.4.1.1",
    "text": "Offline media backups containing cardholder data are stored in a secure location.",
    "type": "summary"
  },
  "ISO:A.5.30": {
    "standard": "ISO",
    "control": "A.5.30",
    "title": "ICT readiness for business continuity",
    "text": "ICT readiness is planned, implemented, maintained and tested based on business continuity objectives and ICT continuity requirements.",
    "type": "summary"
  },
  "CSF:RC.RP-01": {
    "standard": "CSF",
    "control": "RC.RP-01",
    "title": "Incident Recovery Plan Execution",
    "text": "The recovery portion of the incident response plan is executed once initiated from the incident response process",
    "type": "official"
  },
  "53:CP-4": {
    "standard": "53",
    "control": "CP-4",
    "title": "Contingency Plan Testing",
    "text": "a. Test the contingency plan for the system [Assignment: frequency] using the following tests to determine the effectiveness of the plan and the readiness to execute the plan: [Assignment: organization-defined tests].\nb. Review the contingency plan test results; and\nc. Initiate corrective actions, if needed.",
    "type": "official"
  },
  "53:CP-7": {
    "standard": "53",
    "control": "CP-7",
    "title": "Alternate Processing Site",
    "text": "a. Establish an alternate processing site, including necessary agreements to permit the transfer and resumption of [Assignment: system operations] for essential mission and business functions within [Assignment: time period] when the primary processing capabilities are unavailable;\nb. Make available at the alternate processing site, the equipment and supplies required to transfer and resume operations or put contracts in place to support delivery to the site within the organization-defined time period for transfer and resumption; and\nc. Provide controls at the alternate processing site that are equivalent to those at the primary site.",
    "type": "official"
  },
  "ISO:A.5.28": {
    "standard": "ISO",
    "control": "A.5.28",
    "title": "Collection of evidence",
    "text": "Procedures exist to identify, collect, acquire and preserve evidence related to security events.",
    "type": "summary"
  },
  "CSF:RS.AN-03": {
    "standard": "CSF",
    "control": "RS.AN-03",
    "title": "Incident Analysis",
    "text": "Analysis is performed to establish what has taken place during an incident and the root cause of the incident",
    "type": "official"
  },
  "53:IR-4": {
    "standard": "53",
    "control": "IR-4",
    "title": "Incident Handling",
    "text": "a. Implement an incident handling capability for incidents that is consistent with the incident response plan and includes preparation, detection and analysis, containment, eradication, and recovery;\nb. Coordinate incident handling activities with contingency planning activities;\nc. Incorporate lessons learned from ongoing incident handling activities into incident response procedures, training, and testing, and implement the resulting changes accordingly; and\nd. Ensure the rigor, intensity, scope, and results of incident handling activities are comparable and predictable across the organization.",
    "type": "official"
  },
  "PCI:12.10.6": {
    "standard": "PCI",
    "control": "12.10.6",
    "title": "Requirement 12.10.6",
    "text": "The incident response plan is updated with lessons learned and industry developments.",
    "type": "summary"
  },
  "ISO:A.5.20": {
    "standard": "ISO",
    "control": "A.5.20",
    "title": "Addressing information security within supplier agreements",
    "text": "Relevant security requirements are established and agreed with each supplier according to the type of relationship.",
    "type": "summary"
  },
  "CSF:GV.SC-05": {
    "standard": "CSF",
    "control": "GV.SC-05",
    "title": "Cybersecurity Supply Chain Risk Management",
    "text": "Requirements to address cybersecurity risks in supply chains are established, prioritized, and integrated into contracts and other types of agreements with suppliers and other relevant third parties",
    "type": "official"
  },
  "53:SR-6": {
    "standard": "53",
    "control": "SR-6",
    "title": "Supplier Assessments and Reviews",
    "text": "Assess and review the supply chain-related risks associated with suppliers or contractors and the system, system component, or system service they provide [Assignment: frequency].",
    "type": "official"
  },
  "PCI:12.8.2": {
    "standard": "PCI",
    "control": "12.8.2",
    "title": "Requirement 12.8.2",
    "text": "Written agreements with TPSPs include their acknowledgement of responsibility for the security of the account data they handle or could affect.",
    "type": "summary"
  },
  "PCI:12.8.3": {
    "standard": "PCI",
    "control": "12.8.3",
    "title": "Requirement 12.8.3",
    "text": "An established process, including proper due diligence before engagement, is used to engage TPSPs.",
    "type": "summary"
  },
  "ISO:A.5.22": {
    "standard": "ISO",
    "control": "A.5.22",
    "title": "Monitoring, review and change management of supplier services",
    "text": "Suppliers' security practices and service delivery are regularly monitored, reviewed, evaluated, and changes to them are managed.",
    "type": "summary"
  },
  "CSF:GV.SC-07": {
    "standard": "CSF",
    "control": "GV.SC-07",
    "title": "Cybersecurity Supply Chain Risk Management",
    "text": "The risks posed by a supplier, their products and services, and other third parties are understood, recorded, prioritized, assessed, responded to, and monitored over the course of the relationship",
    "type": "official"
  },
  "53:SA-9": {
    "standard": "53",
    "control": "SA-9",
    "title": "External System Services",
    "text": "a. Require that providers of external system services comply with organizational security and privacy requirements and employ the following controls: [Assignment: controls];\nb. Define and document organizational oversight and user roles and responsibilities with regard to external system services; and\nc. Employ the following processes, methods, and techniques to monitor control compliance by external service providers on an ongoing basis: [Assignment: processes, methods, and techniques].",
    "type": "official"
  },
  "PCI:12.8.4": {
    "standard": "PCI",
    "control": "12.8.4",
    "title": "Requirement 12.8.4",
    "text": "A program monitors each TPSP's PCI DSS compliance status at least once every 12 months.",
    "type": "summary"
  },
  "PCI:12.8.5": {
    "standard": "PCI",
    "control": "12.8.5",
    "title": "Requirement 12.8.5",
    "text": "Records show which requirements each TPSP manages, which the entity manages, and which are shared.",
    "type": "summary"
  },
  "ISO:A.5.21": {
    "standard": "ISO",
    "control": "A.5.21",
    "title": "Managing information security in the ICT supply chain",
    "text": "Processes are defined and implemented to manage security risks in the supply chain of ICT products and services.",
    "type": "summary"
  },
  "CSF:ID.RA-09": {
    "standard": "CSF",
    "control": "ID.RA-09",
    "title": "Risk Assessment",
    "text": "The authenticity and integrity of hardware and software are assessed prior to acquisition and use",
    "type": "official"
  },
  "53:SI-7(15)": {
    "standard": "53",
    "control": "SI-7(15)",
    "title": "Code Authentication",
    "text": "Implement cryptographic mechanisms to authenticate the following software or firmware components prior to installation: [Assignment: software or firmware components].",
    "type": "official"
  },
  "PCI:6.3.2": {
    "standard": "PCI",
    "control": "6.3.2",
    "title": "Requirement 6.3.2",
    "text": "An inventory of bespoke and custom software and its third-party components is maintained to support vulnerability and patch management.",
    "type": "summary"
  }
};

const ITEMS = [
  {
    "id": "GOV-01",
    "section": "GOV",
    "likelihood": 3,
    "impact": 4,
    "askWho": [
      "CISO",
      "GRC"
    ],
    "refs": [
      "ISO:6.1.2",
      "CSF:ID.RA-05",
      "53:RA-3",
      "PCI:12.3.1"
    ],
    "tldr": "The bank finds, scores and handles its risks based on a risk level the board approved.",
    "question": "Do you do a written cyber risk assessment at least once a year and after big changes? Do you score each risk by likelihood and impact and compare it to the risk level the board accepts? Does every risk have an owner and a decision (avoid, accept, transfer or reduce)?",
    "actions": [
      "Ask for the risk register. Each risk should list the asset, threat, weakness, likelihood, impact, owner, decision and due date.",
      "See if there is a signed risk appetite statement, and if every accepted risk was approved by someone allowed to approve it.",
      "Pick 3 risks marked as reduced and follow each one to a working control with proof.",
      "For every PCI DSS requirement where the bank chose its own frequency, there should be a written risk analysis.",
      "Improvement: for the top 10 risks, estimate the yearly loss (cost of one incident times how often it may happen in a year), so the bank can compare the cost of a control with the cost of a breach."
    ],
    "evidence": [
      "Risk method",
      "Risk register",
      "Signed risk appetite statement",
      "Targeted risk analyses"
    ],
    "justification": "Risk is roughly the chance that a threat hits a weakness, times the cost if it happens. Without one way to measure risk, money goes to whoever shouts loudest and not to the biggest danger. The register also turns this audit into a ranked spending plan.",
    "presenter": 1,
    "ar": {
      "tldr": "يحدد البنك مخاطره ويقيّمها ويعالجها وفق مستوى المخاطر الذي وافق عليه مجلس الإدارة.",
      "question": "هل تُجرون تقييمًا مكتوبًا للمخاطر السيبرانية مرة واحدة على الأقل سنويًا وبعد أي تغيير كبير؟ هل تقيّمون كل خطر حسب الاحتمالية والأثر وتقارنونه بمستوى المخاطر الذي يقبله مجلس الإدارة؟ هل لكل خطر مالك وقرار (تجنب، قبول، نقل أو تخفيض)؟",
      "actions": [
        "اطلب سجل المخاطر. يجب أن يذكر كل خطر: الأصل، التهديد، نقطة الضعف، الاحتمالية، الأثر، المالك، القرار وتاريخ الاستحقاق.",
        "تحقق من وجود بيان موقّع لشهية المخاطر، ومن أن كل خطر مقبول وافق عليه شخص مخوّل بذلك.",
        "اختر 3 مخاطر مصنفة على أنها تم تخفيضها، وتتبّع كل واحد منها حتى ضابط رقابي يعمل مع إثبات.",
        "لكل متطلب في PCI DSS اختار البنك فيه تكراره بنفسه، يجب وجود تحليل مخاطر مكتوب.",
        "لأعلى 10 مخاطر، قدّر الخسارة السنوية (تكلفة الحادث الواحد مضروبة في عدد مرات حدوثه المحتملة في السنة)، حتى يقارن البنك تكلفة الضابط الرقابي بتكلفة الاختراق."
      ],
      "evidence": [
        "منهجية المخاطر",
        "سجل المخاطر",
        "بيان شهية المخاطر الموقّع",
        "تحليلات المخاطر الموجّهة"
      ],
      "justification": "الخطر تقريبًا هو احتمال أن يستغل تهديدٌ نقطةَ ضعف، مضروبًا في التكلفة إذا حدث ذلك. بدون طريقة موحدة لقياس المخاطر، تذهب الأموال لمن يرفع صوته أكثر وليس للخطر الأكبر. كما يحوّل السجل هذا التدقيق إلى خطة إنفاق مرتبة حسب الأولوية."
    },
    "de": {
      "tldr": "Die Bank erkennt, bewertet und behandelt ihre Risiken anhand eines vom Vorstand genehmigten Risikoniveaus.",
      "question": "Führen Sie mindestens einmal im Jahr und nach großen Änderungen eine schriftliche Cyber-Risikobewertung durch? Bewerten Sie jedes Risiko nach Eintrittswahrscheinlichkeit und Auswirkung und vergleichen Sie es mit dem Risikoniveau, das der Vorstand akzeptiert? Hat jedes Risiko einen Verantwortlichen und eine Entscheidung (vermeiden, akzeptieren, übertragen oder reduzieren)?",
      "actions": [
        "Fordern Sie das Risikoregister an. Jedes Risiko sollte Asset, Bedrohung, Schwachstelle, Wahrscheinlichkeit, Auswirkung, Verantwortlichen, Entscheidung und Fälligkeitsdatum enthalten.",
        "Prüfen Sie, ob es eine unterschriebene Risikoappetit-Erklärung gibt und ob jedes akzeptierte Risiko von einer dazu berechtigten Person genehmigt wurde.",
        "Wählen Sie 3 als reduziert markierte Risiken und verfolgen Sie jedes bis zu einer funktionierenden Kontrolle mit Nachweis.",
        "Für jede PCI-DSS-Anforderung, bei der die Bank die Häufigkeit selbst festgelegt hat, sollte eine schriftliche Risikoanalyse vorliegen.",
        "Für die 10 größten Risiken den jährlichen Verlust schätzen (Kosten eines Vorfalls mal erwartete Häufigkeit pro Jahr), damit die Bank die Kosten einer Kontrolle mit den Kosten eines Angriffs vergleichen kann."
      ],
      "evidence": [
        "Risikomethodik",
        "Risikoregister",
        "Unterschriebene Risikoappetit-Erklärung",
        "Gezielte Risikoanalysen"
      ],
      "justification": "Risiko ist grob die Wahrscheinlichkeit, dass eine Bedrohung eine Schwachstelle trifft, mal die Kosten, wenn das passiert. Ohne einheitliche Risikomessung fließt das Geld zu dem, der am lautesten ruft, und nicht zur größten Gefahr. Das Register macht dieses Audit außerdem zu einem priorisierten Ausgabenplan."
    }
  },
  {
    "id": "GOV-02",
    "section": "GOV",
    "likelihood": 3,
    "impact": 4,
    "askWho": [
      "DPO",
      "ARCH",
      "CISO"
    ],
    "refs": [
      "ISO:A.5.12",
      "CSF:ID.AM-07",
      "53:CM-12",
      "PCI:1.2.4",
      "PCI:12.5.2"
    ],
    "tldr": "The bank knows what sensitive data it has, where it goes, and what is in PCI scope.",
    "question": "Can you show us how you classify data, and an up-to-date diagram of how card and customer data is created, stored, used, shared, archived and deleted across all channels? When did you last confirm your PCI DSS scope?",
    "actions": [
      "Get the data flow diagrams for every channel (mobile app, branches and ATMs, card switch, SWIFT, cloud) and compare each flow with what the network team actually sees.",
      "Data levels (Public, Internal, Confidential, Restricted) should be defined and used on databases, file shares and backups.",
      "Confirm that PCI DSS scope was written down and confirmed in the last 12 months and after every big change.",
      "Ask for the last scan that looks for card numbers in the wrong places, like file shares, old emails and app logs.",
      "Improvement: link each data level to a control for every stage of its life, from creation to deletion, so keeping and deleting data happens automatically."
    ],
    "evidence": [
      "Data classification policy",
      "Data flow diagrams",
      "Scope confirmation",
      "Card data scan report"
    ],
    "justification": "You can't protect data you can't find. Forgotten copies of card data make a breach bigger and the audit wider. Clear data flows also show where data must be encrypted while it moves.",
    "presenter": 1,
    "ar": {
      "tldr": "يعرف البنك ما لديه من بيانات حساسة، وأين تنتقل، وما الذي يقع ضمن نطاق PCI.",
      "question": "هل يمكنكم أن تُرونا كيف تصنفون البيانات، ومخططًا محدّثًا لكيفية إنشاء بيانات البطاقات والعملاء وتخزينها واستخدامها ومشاركتها وأرشفتها وحذفها عبر كل القنوات؟ متى أكدتم نطاق PCI DSS آخر مرة؟",
      "actions": [
        "احصل على مخططات تدفق البيانات لكل قناة (تطبيق الموبايل، الفروع وأجهزة الصراف الآلي، محوّل البطاقات، SWIFT، السحابة) وقارن كل تدفق بما يراه فريق الشبكات فعليًا.",
        "يجب تعريف مستويات البيانات (عام، داخلي، سري، مقيّد) وتطبيقها على قواعد البيانات ومجلدات المشاركة والنسخ الاحتياطية.",
        "تأكد من أن نطاق PCI DSS موثّق ومؤكَّد خلال آخر 12 شهرًا وبعد كل تغيير كبير.",
        "اطلب آخر فحص يبحث عن أرقام البطاقات في أماكن خاطئة، مثل مجلدات المشاركة والرسائل القديمة وسجلات التطبيقات.",
        "اربط كل مستوى بيانات بضابط رقابي لكل مرحلة من دورة حياته، من الإنشاء حتى الحذف، حتى يتم الاحتفاظ بالبيانات وحذفها تلقائيًا."
      ],
      "evidence": [
        "سياسة تصنيف البيانات",
        "مخططات تدفق البيانات",
        "تأكيد النطاق",
        "تقرير فحص بيانات البطاقات"
      ],
      "justification": "لا يمكنك حماية بيانات لا تعرف مكانها. النسخ المنسية من بيانات البطاقات تجعل الاختراق أكبر ونطاق التدقيق أوسع. كما توضح تدفقات البيانات الواضحة أين يجب تشفير البيانات أثناء انتقالها."
    },
    "de": {
      "tldr": "Die Bank weiß, welche sensiblen Daten sie hat, wohin sie fließen und was im PCI-Scope liegt.",
      "question": "Können Sie uns zeigen, wie Sie Daten klassifizieren, und ein aktuelles Diagramm, wie Karten- und Kundendaten über alle Kanäle erstellt, gespeichert, genutzt, geteilt, archiviert und gelöscht werden? Wann haben Sie Ihren PCI-DSS-Scope zuletzt bestätigt?",
      "actions": [
        "Holen Sie die Datenflussdiagramme für jeden Kanal (Mobile App, Filialen und Geldautomaten, Kartenswitch, SWIFT, Cloud) und vergleichen Sie jeden Fluss mit dem, was das Netzwerkteam tatsächlich sieht.",
        "Datenstufen (Öffentlich, Intern, Vertraulich, Streng vertraulich) sollten definiert und auf Datenbanken, Dateifreigaben und Backups angewendet sein.",
        "Bestätigen Sie, dass der PCI-DSS-Scope in den letzten 12 Monaten und nach jeder großen Änderung dokumentiert und bestätigt wurde.",
        "Fordern Sie den letzten Scan an, der Kartennummern an falschen Orten sucht, z. B. in Dateifreigaben, alten E-Mails und App-Logs.",
        "Jede Datenstufe mit einer Kontrolle für jede Phase ihres Lebenszyklus verknüpfen, von der Erstellung bis zur Löschung, damit Aufbewahrung und Löschung automatisch erfolgen."
      ],
      "evidence": [
        "Richtlinie zur Datenklassifizierung",
        "Datenflussdiagramme",
        "Scope-Bestätigung",
        "Bericht zum Kartendaten-Scan"
      ],
      "justification": "Daten, die man nicht findet, kann man nicht schützen. Vergessene Kopien von Kartendaten machen einen Angriff größer und das Audit breiter. Klare Datenflüsse zeigen auch, wo Daten bei der Übertragung verschlüsselt werden müssen."
    }
  },
  {
    "id": "GOV-03",
    "section": "GOV",
    "likelihood": 5,
    "impact": 3,
    "askWho": [
      "CISO",
      "HR",
      "MAIL"
    ],
    "refs": [
      "ISO:A.6.3",
      "CSF:PR.AT-01",
      "53:AT-2(3)",
      "PCI:12.6.3.1",
      "PCI:5.4.1"
    ],
    "tldr": "Staff can spot and report phishing and scams, and email has tools that block phishing.",
    "question": "Do all staff and contractors get security awareness training when they join and at least once a year, including fake phishing tests? Do you have automatic anti-phishing tools on email?",
    "actions": [
      "Get training completion rates per department. Anything under 95% is a finding.",
      "Go through the last 2 fake phishing campaigns: how many clicked, how many reported, and what happened with people who clicked more than once.",
      "Look up the SPF, DKIM and DMARC records of the bank's domains (DMARC should block fake mail), and ask if links and attachments in incoming mail are scanned or opened in a sandbox.",
      "Admins, developers and call center staff need extra training for their role, including phone scams and account takeover.",
      "Improvement: a one-click Report phishing button that sends reports to the SOC, and tracking how fast people report."
    ],
    "evidence": [
      "Training completion report",
      "Phishing test results",
      "Mail gateway settings"
    ],
    "justification": "Even a well-built system can be beaten if someone is tricked into helping the attacker. Phishing is the most common first step in attacks on banks and in customer account takeovers, and rules that are hard for people to follow end up being skipped.",
    "presenter": 1,
    "ar": {
      "tldr": "يستطيع الموظفون اكتشاف التصيد الاحتيالي والاحتيال والإبلاغ عنهما، ويملك البريد الإلكتروني أدوات تمنع التصيد.",
      "question": "هل يحصل كل الموظفين والمتعاقدين على تدريب للتوعية الأمنية عند انضمامهم ومرة سنويًا على الأقل، بما في ذلك اختبارات تصيد وهمية؟ هل لديكم أدوات آلية لمكافحة التصيد على البريد الإلكتروني؟",
      "actions": [
        "احصل على نسب إكمال التدريب لكل إدارة. أي نسبة أقل من 95% تُعتبر ملاحظة.",
        "راجع آخر حملتين للتصيد الوهمي: كم شخصًا ضغط على الرابط، وكم شخصًا أبلغ، وما الذي حدث مع من ضغط أكثر من مرة.",
        "افحص سجلات SPF وDKIM وDMARC لنطاقات البنك (يجب أن يمنع DMARC البريد المزيف)، واسأل هل يتم فحص الروابط والمرفقات في البريد الوارد أو فتحها في بيئة معزولة (sandbox).",
        "يحتاج مسؤولو الأنظمة والمطورون وموظفو مركز الاتصال إلى تدريب إضافي خاص بأدوارهم، بما في ذلك الاحتيال الهاتفي والاستيلاء على الحسابات.",
        "زر بنقرة واحدة للإبلاغ عن التصيد يرسل البلاغات إلى مركز العمليات الأمنية (SOC)، مع قياس سرعة إبلاغ الموظفين."
      ],
      "evidence": [
        "تقرير إكمال التدريب",
        "نتائج اختبارات التصيد",
        "إعدادات بوابة البريد"
      ],
      "justification": "حتى النظام المبني جيدًا يمكن اختراقه إذا خُدع شخص ما لمساعدة المهاجم. التصيد هو الخطوة الأولى الأكثر شيوعًا في الهجمات على البنوك وفي الاستيلاء على حسابات العملاء، والقواعد الصعبة على الناس ينتهي بها الأمر إلى التجاهل."
    },
    "de": {
      "tldr": "Mitarbeitende erkennen und melden Phishing und Betrug, und das E-Mail-System hat Werkzeuge, die Phishing blockieren.",
      "question": "Erhalten alle Mitarbeitenden und externen Kräfte beim Eintritt und mindestens einmal jährlich ein Security-Awareness-Training, einschließlich simulierter Phishing-Tests? Haben Sie automatische Anti-Phishing-Werkzeuge für E-Mail?",
      "actions": [
        "Holen Sie die Abschlussquoten der Schulungen pro Abteilung ein. Alles unter 95 % ist ein Befund.",
        "Gehen Sie die letzten 2 simulierten Phishing-Kampagnen durch: Wie viele haben geklickt, wie viele haben gemeldet und was geschah mit Personen, die mehrmals geklickt haben?",
        "Prüfen Sie die SPF-, DKIM- und DMARC-Einträge der Bank-Domains (DMARC sollte gefälschte Mails blockieren) und fragen Sie, ob Links und Anhänge in eingehenden Mails gescannt oder in einer Sandbox geöffnet werden.",
        "Administratoren, Entwickler und Callcenter-Mitarbeitende brauchen zusätzliches, rollenspezifisches Training, auch zu Telefonbetrug und Kontoübernahme.",
        "Ein Phishing-Melden-Button mit einem Klick, der Meldungen an das SOC sendet, und Messung, wie schnell Mitarbeitende melden."
      ],
      "evidence": [
        "Bericht zu Schulungsabschlüssen",
        "Ergebnisse der Phishing-Tests",
        "Einstellungen des Mail-Gateways"
      ],
      "justification": "Selbst ein gut gebautes System kann überwunden werden, wenn jemand dazu gebracht wird, dem Angreifer zu helfen. Phishing ist der häufigste erste Schritt bei Angriffen auf Banken und bei der Übernahme von Kundenkonten, und Regeln, die für Menschen schwer einzuhalten sind, werden am Ende umgangen."
    }
  },
  {
    "id": "IAM-01",
    "section": "IAM",
    "likelihood": 4,
    "impact": 5,
    "askWho": [
      "IAM",
      "NET"
    ],
    "refs": [
      "ISO:A.8.5",
      "CSF:PR.AA-03",
      "53:IA-2(1)",
      "PCI:8.4.2",
      "PCI:8.5.1"
    ],
    "tldr": "Every admin login, remote login and login to the card environment needs MFA that nobody can skip.",
    "question": "Is MFA required for all non-console access to the card data environment, all remote access from outside the network, and all admin accounts? Can anyone, even an admin, skip it?",
    "actions": [
      "Export the identity provider and VPN settings. MFA must be on for admin consoles, VPN, cloud consoles and jump servers.",
      "Watch someone try to log in to a card environment system without the second factor. It should fail.",
      "One-time codes should not work twice, and admins should use phishing-resistant keys like FIDO2.",
      "Ask how break-glass (emergency) accounts work: they should be in a vault, send an alert when used, and be tested at least once a year.",
      "Improvement: smart MFA that asks for more proof for a new country, a new device, or two logins from far-apart places in a short time."
    ],
    "evidence": [
      "MFA settings",
      "Break-glass procedure",
      "MFA exception list"
    ],
    "justification": "Stolen passwords are the cheapest way into a bank. With MFA a leaked password alone is useless, and PCI DSS requires MFA for all non-console access to the card environment.",
    "presenter": 1,
    "ar": {
      "tldr": "كل تسجيل دخول إداري أو عن بُعد أو إلى بيئة البطاقات يحتاج إلى مصادقة متعددة العوامل (MFA) لا يمكن لأحد تجاوزها.",
      "question": "هل المصادقة متعددة العوامل مطلوبة لكل دخول غير مباشر (non-console) إلى بيئة بيانات البطاقات، ولكل دخول عن بُعد من خارج الشبكة، ولكل الحسابات الإدارية؟ هل يستطيع أي شخص، حتى مسؤول النظام، تجاوزها؟",
      "actions": [
        "صدّر إعدادات مزوّد الهوية وشبكة VPN. يجب تفعيل MFA على لوحات الإدارة وVPN ولوحات السحابة وخوادم القفز (jump servers).",
        "راقب شخصًا يحاول الدخول إلى نظام في بيئة البطاقات بدون العامل الثاني. يجب أن تفشل المحاولة.",
        "يجب ألا تعمل الرموز لمرة واحدة مرتين، ويجب أن يستخدم مسؤولو الأنظمة مفاتيح مقاومة للتصيد مثل FIDO2.",
        "اسأل كيف تعمل حسابات الطوارئ (break-glass): يجب أن تكون في خزنة، وأن ترسل تنبيهًا عند استخدامها، وأن تُختبر مرة سنويًا على الأقل.",
        "مصادقة ذكية تطلب إثباتًا إضافيًا عند الدخول من دولة جديدة أو جهاز جديد، أو عند تسجيلَي دخول من مكانين بعيدين في وقت قصير."
      ],
      "evidence": [
        "إعدادات MFA",
        "إجراء حسابات الطوارئ",
        "قائمة استثناءات MFA"
      ],
      "justification": "كلمات المرور المسروقة هي أرخص طريق لدخول البنك. مع MFA تصبح كلمة المرور المسرّبة وحدها بلا فائدة، ويشترط PCI DSS المصادقة متعددة العوامل لكل دخول غير مباشر إلى بيئة البطاقات."
    },
    "de": {
      "tldr": "Jede Admin-Anmeldung, Fernanmeldung und Anmeldung in der Kartenumgebung braucht MFA, die niemand umgehen kann.",
      "question": "Ist MFA für jeden Nicht-Konsolen-Zugriff auf die Kartendatenumgebung, jeden Fernzugriff von außerhalb des Netzwerks und alle Admin-Konten vorgeschrieben? Kann jemand, auch ein Admin, sie umgehen?",
      "actions": [
        "Exportieren Sie die Einstellungen des Identitätsanbieters und des VPN. MFA muss für Admin-Konsolen, VPN, Cloud-Konsolen und Jump-Server aktiv sein.",
        "Beobachten Sie, wie jemand versucht, sich ohne zweiten Faktor an einem System der Kartenumgebung anzumelden. Es muss fehlschlagen.",
        "Einmalcodes dürfen nicht zweimal funktionieren, und Admins sollten Phishing-resistente Schlüssel wie FIDO2 nutzen.",
        "Fragen Sie, wie Notfallkonten (Break-Glass) funktionieren: Sie sollten in einem Tresor liegen, bei Nutzung einen Alarm auslösen und mindestens einmal jährlich getestet werden.",
        "Intelligente MFA, die bei einem neuen Land, einem neuen Gerät oder zwei Anmeldungen von weit entfernten Orten in kurzer Zeit zusätzliche Nachweise verlangt."
      ],
      "evidence": [
        "MFA-Einstellungen",
        "Break-Glass-Verfahren",
        "Liste der MFA-Ausnahmen"
      ],
      "justification": "Gestohlene Passwörter sind der billigste Weg in eine Bank. Mit MFA ist ein geleaktes Passwort allein nutzlos, und PCI DSS verlangt MFA für jeden Nicht-Konsolen-Zugriff auf die Kartenumgebung."
    }
  },
  {
    "id": "IAM-02",
    "section": "IAM",
    "likelihood": 4,
    "impact": 4,
    "askWho": [
      "IAM",
      "OWN"
    ],
    "refs": [
      "ISO:A.5.18",
      "CSF:PR.AA-05",
      "53:AC-6",
      "53:AC-5",
      "PCI:7.2.4",
      "PCI:8.2.6"
    ],
    "tldr": "People only get the access their job needs, it is rechecked every 6 months, and duties are split.",
    "question": "Do you give access through roles based on job and least privilege? Do managers recheck all user and vendor accounts at least every 6 months? Are leavers' accounts turned off right away?",
    "actions": [
      "Review the role-to-permission list for core banking and card systems.",
      "Pick 10 joiners, movers and leavers. Access must be approved before it is given, and leavers must lose it on their last day.",
      "Ask for proof of the last 2 six-month access reviews (vendor accounts included), and make sure accounts unused for 90 days are turned off.",
      "Improvement: block conflicting duties in the system, for example the same person creating and approving a new payment beneficiary."
    ],
    "evidence": [
      "Role matrix",
      "Joiner, mover and leaver tickets",
      "Signed access reviews"
    ],
    "justification": "Too much access turns any hacked or dishonest account into a full breach. Least privilege limits the damage, and splitting duties stops one person from doing a whole fraud alone.",
    "presenter": 1,
    "ar": {
      "tldr": "يحصل الموظفون فقط على الصلاحيات التي تحتاجها وظائفهم، وتُراجَع كل 6 أشهر، ويتم فصل المهام.",
      "question": "هل تمنحون الصلاحيات عبر أدوار مبنية على الوظيفة ومبدأ أقل الصلاحيات؟ هل يراجع المديرون كل حسابات المستخدمين والموردين كل 6 أشهر على الأقل؟ هل تُعطَّل حسابات المغادرين فورًا؟",
      "actions": [
        "راجع قائمة ربط الأدوار بالصلاحيات لأنظمة الخدمات المصرفية الأساسية وأنظمة البطاقات.",
        "اختر 10 من المنضمين الجدد والمنقولين والمغادرين. يجب الموافقة على الصلاحية قبل منحها، ويجب أن يفقدها المغادرون في آخر يوم عمل لهم.",
        "اطلب إثبات آخر مراجعتين نصف سنويتين للصلاحيات (بما فيها حسابات الموردين)، وتأكد من تعطيل الحسابات غير المستخدمة لمدة 90 يومًا.",
        "منع المهام المتعارضة داخل النظام، مثل أن يقوم نفس الشخص بإنشاء مستفيد جديد للدفع والموافقة عليه."
      ],
      "evidence": [
        "مصفوفة الأدوار",
        "طلبات المنضمين والمنقولين والمغادرين",
        "مراجعات الصلاحيات الموقّعة"
      ],
      "justification": "الصلاحيات الزائدة تحوّل أي حساب مخترق أو غير أمين إلى اختراق كامل. مبدأ أقل الصلاحيات يحدّ من الضرر، وفصل المهام يمنع شخصًا واحدًا من تنفيذ عملية احتيال كاملة بمفرده."
    },
    "de": {
      "tldr": "Mitarbeitende erhalten nur die Zugriffe, die ihre Arbeit erfordert, diese werden alle 6 Monate überprüft, und Aufgaben sind getrennt.",
      "question": "Vergeben Sie Zugriffe über Rollen nach Tätigkeit und dem Prinzip der minimalen Rechte? Überprüfen Führungskräfte alle Benutzer- und Lieferantenkonten mindestens alle 6 Monate? Werden Konten von ausscheidenden Mitarbeitenden sofort deaktiviert?",
      "actions": [
        "Prüfen Sie die Zuordnung von Rollen zu Berechtigungen für Kernbanken- und Kartensysteme.",
        "Wählen Sie 10 Eintritte, Wechsel und Austritte. Zugriffe müssen vor der Vergabe genehmigt sein, und Ausscheidende müssen sie an ihrem letzten Tag verlieren.",
        "Fordern Sie Nachweise der letzten 2 halbjährlichen Zugriffsprüfungen an (einschließlich Lieferantenkonten) und stellen Sie sicher, dass 90 Tage unbenutzte Konten deaktiviert werden.",
        "Unvereinbare Aufgaben im System sperren, z. B. dass dieselbe Person einen neuen Zahlungsempfänger anlegt und freigibt."
      ],
      "evidence": [
        "Rollenmatrix",
        "Tickets zu Eintritt, Wechsel und Austritt",
        "Unterschriebene Zugriffsprüfungen"
      ],
      "justification": "Zu viele Rechte machen jedes gehackte oder unehrliche Konto zu einem vollständigen Angriff. Minimale Rechte begrenzen den Schaden, und Aufgabentrennung verhindert, dass eine Person allein einen ganzen Betrug ausführt."
    }
  },
  {
    "id": "IAM-03",
    "section": "IAM",
    "likelihood": 3,
    "impact": 5,
    "askWho": [
      "IAM",
      "ITOPS"
    ],
    "refs": [
      "ISO:A.8.2",
      "CSF:PR.AA-05",
      "53:AC-6(5)",
      "PCI:8.6.1"
    ],
    "tldr": "Admin passwords are kept in a vault, given only when needed, and admin sessions are recorded.",
    "question": "Are admin accounts (domain admins, database admins, root and cloud super users) limited to named people and managed through a PAM vault, with access given only when needed and sessions recorded? Who reviews what admins do?",
    "actions": [
      "List all admin accounts and match them with HR records and the vault. Any account outside the vault is a finding.",
      "Passwords of shared and system accounts should change by themselves after each use.",
      "Replay 2 random admin sessions on the card switch servers and ask who reviewed them.",
      "Normal admins should not be able to debug or dump memory.",
      "Improvement: no permanent admin rights. Access is given for a set time and approved per task."
    ],
    "evidence": [
      "Admin account list",
      "PAM vault report",
      "Session review log"
    ],
    "justification": "Admin passwords are the keys to everything, and attackers pull them from memory to move around the network. A vault and short-term access cut the time a stolen password is useful.",
    "presenter": 1,
    "ar": {
      "tldr": "كلمات مرور المسؤولين محفوظة في خزنة، وتُمنح فقط عند الحاجة، وتُسجَّل الجلسات الإدارية.",
      "question": "هل الحسابات الإدارية (مسؤولو النطاق، مسؤولو قواعد البيانات، root والمستخدمون الخارقون في السحابة) محصورة بأشخاص معروفين بالاسم ومُدارة عبر خزنة PAM، مع منح الصلاحية فقط عند الحاجة وتسجيل الجلسات؟ من يراجع ما يفعله المسؤولون؟",
      "actions": [
        "اجمع كل الحسابات الإدارية وطابقها مع سجلات الموارد البشرية والخزنة. أي حساب خارج الخزنة يُعتبر ملاحظة.",
        "يجب أن تتغير كلمات مرور الحسابات المشتركة وحسابات النظام تلقائيًا بعد كل استخدام.",
        "أعد تشغيل جلستين إداريتين عشوائيتين على خوادم محوّل البطاقات واسأل من راجعهما.",
        "يجب ألا يستطيع المسؤولون العاديون تصحيح الأخطاء (debug) أو تفريغ الذاكرة.",
        "لا صلاحيات إدارية دائمة. تُمنح الصلاحية لفترة محددة وتتم الموافقة عليها لكل مهمة."
      ],
      "evidence": [
        "قائمة الحسابات الإدارية",
        "تقرير خزنة PAM",
        "سجل مراجعة الجلسات"
      ],
      "justification": "كلمات مرور المسؤولين هي مفاتيح كل شيء، والمهاجمون يستخرجونها من الذاكرة للتنقل داخل الشبكة. الخزنة والصلاحيات قصيرة المدة تقلل الوقت الذي تبقى فيه كلمة المرور المسروقة مفيدة."
    },
    "de": {
      "tldr": "Admin-Passwörter liegen in einem Tresor, werden nur bei Bedarf ausgegeben, und Admin-Sitzungen werden aufgezeichnet.",
      "question": "Sind Admin-Konten (Domain-Admins, Datenbank-Admins, Root und Cloud-Superuser) auf namentlich bekannte Personen beschränkt und über einen PAM-Tresor verwaltet, mit Zugriff nur bei Bedarf und Aufzeichnung der Sitzungen? Wer prüft, was Admins tun?",
      "actions": [
        "Listen Sie alle Admin-Konten auf und gleichen Sie sie mit HR-Daten und dem Tresor ab. Jedes Konto außerhalb des Tresors ist ein Befund.",
        "Passwörter von gemeinsam genutzten und Systemkonten sollten sich nach jeder Nutzung automatisch ändern.",
        "Spielen Sie 2 zufällige Admin-Sitzungen auf den Kartenswitch-Servern ab und fragen Sie, wer sie geprüft hat.",
        "Normale Admins sollten nicht debuggen oder Speicher auslesen (dumpen) können.",
        "Keine dauerhaften Admin-Rechte. Zugriff wird für eine festgelegte Zeit und pro Aufgabe genehmigt."
      ],
      "evidence": [
        "Liste der Admin-Konten",
        "PAM-Tresor-Bericht",
        "Protokoll der Sitzungsprüfungen"
      ],
      "justification": "Admin-Passwörter sind die Schlüssel zu allem, und Angreifer ziehen sie aus dem Speicher, um sich im Netzwerk zu bewegen. Ein Tresor und kurzfristige Zugriffe verkürzen die Zeit, in der ein gestohlenes Passwort nützlich ist."
    }
  },
  {
    "id": "IAM-04",
    "section": "IAM",
    "likelihood": 3,
    "impact": 4,
    "askWho": [
      "IAM",
      "APPSEC"
    ],
    "refs": [
      "ISO:A.5.17",
      "CSF:PR.AA-01",
      "53:IA-5(1)",
      "PCI:8.3.6",
      "PCI:8.3.4",
      "PCI:8.2.8"
    ],
    "tldr": "Passwords are long enough, accounts lock after too many wrong tries, and passwords are stored salted and slowly hashed.",
    "question": "Do password rules require at least 12 characters, lock the account after 10 wrong tries or less for at least 30 minutes, and log users out after 15 idle minutes? How do you store staff and customer passwords?",
    "actions": [
      "Compare the directory, identity provider and app settings with the limits: 12 characters, 10 tries, 30-minute lock, 15-minute idle timeout.",
      "Look at how passwords are stored in the database. We expect a slow hash (bcrypt, scrypt or Argon2) with a unique salt per user and a good cost setting, and never MD5, SHA-1 or unsalted hashes.",
      "New passwords should be compared with a list of common and leaked passwords, and login secrets should be encrypted when sent and when stored.",
      "Improvement: raise the hashing cost and re-hash each password at the user's next login."
    ],
    "evidence": [
      "Password settings",
      "Password storage design",
      "Blocked password list"
    ],
    "justification": "If a password table leaks, attackers crack it offline with word lists and precomputed tables. A unique salt stops the precomputed tables and a slow hash makes every guess cost more. A strong hash can't save a weak password that is easy to guess, though.",
    "presenter": 1,
    "ar": {
      "tldr": "كلمات المرور طويلة بما يكفي، والحسابات تُقفل بعد محاولات خاطئة كثيرة، وكلمات المرور تُخزَّن مع salt وبدالة تجزئة بطيئة.",
      "question": "هل تشترط قواعد كلمات المرور 12 حرفًا على الأقل، وقفل الحساب بعد 10 محاولات خاطئة أو أقل لمدة 30 دقيقة على الأقل، وتسجيل خروج المستخدم بعد 15 دقيقة من عدم النشاط؟ كيف تخزّنون كلمات مرور الموظفين والعملاء؟",
      "actions": [
        "قارن إعدادات الدليل (directory) ومزوّد الهوية والتطبيقات بالحدود: 12 حرفًا، 10 محاولات، قفل لمدة 30 دقيقة، انتهاء الجلسة بعد 15 دقيقة من عدم النشاط.",
        "افحص كيف تُخزَّن كلمات المرور في قاعدة البيانات. نتوقع دالة تجزئة بطيئة (bcrypt أو scrypt أو Argon2) مع salt فريد لكل مستخدم وإعداد تكلفة مناسب، وليس أبدًا MD5 أو SHA-1 أو تجزئة بدون salt.",
        "يجب مقارنة كلمات المرور الجديدة بقائمة كلمات المرور الشائعة والمسرّبة، ويجب تشفير بيانات الدخول السرية أثناء إرسالها وتخزينها.",
        "رفع تكلفة التجزئة وإعادة تجزئة كل كلمة مرور عند تسجيل دخول المستخدم التالي."
      ],
      "evidence": [
        "إعدادات كلمات المرور",
        "تصميم تخزين كلمات المرور",
        "قائمة كلمات المرور الممنوعة"
      ],
      "justification": "إذا تسرّب جدول كلمات المرور، يكسره المهاجمون دون اتصال باستخدام قوائم الكلمات والجداول المحسوبة مسبقًا. الـ salt الفريد يوقف الجداول المحسوبة مسبقًا، والتجزئة البطيئة تجعل كل تخمين أكثر تكلفة. لكن التجزئة القوية لا تنقذ كلمة مرور ضعيفة سهلة التخمين."
    },
    "de": {
      "tldr": "Passwörter sind lang genug, Konten werden nach zu vielen Fehlversuchen gesperrt, und Passwörter werden gesalzen und mit langsamem Hash gespeichert.",
      "question": "Verlangen die Passwortregeln mindestens 12 Zeichen, sperren sie das Konto nach höchstens 10 Fehlversuchen für mindestens 30 Minuten und melden sie Benutzer nach 15 Minuten Inaktivität ab? Wie speichern Sie Passwörter von Mitarbeitenden und Kunden?",
      "actions": [
        "Vergleichen Sie die Einstellungen von Verzeichnis, Identitätsanbieter und Anwendungen mit den Grenzwerten: 12 Zeichen, 10 Versuche, 30 Minuten Sperre, 15 Minuten Inaktivitäts-Timeout.",
        "Prüfen Sie, wie Passwörter in der Datenbank gespeichert werden. Wir erwarten einen langsamen Hash (bcrypt, scrypt oder Argon2) mit eindeutigem Salt pro Benutzer und gutem Kostenfaktor, niemals MD5, SHA-1 oder ungesalzene Hashes.",
        "Neue Passwörter sollten mit einer Liste häufiger und geleakter Passwörter abgeglichen werden, und Anmeldegeheimnisse sollten bei Übertragung und Speicherung verschlüsselt sein.",
        "Den Hash-Kostenfaktor erhöhen und jedes Passwort bei der nächsten Anmeldung neu hashen."
      ],
      "evidence": [
        "Passworteinstellungen",
        "Design der Passwortspeicherung",
        "Liste gesperrter Passwörter"
      ],
      "justification": "Wenn eine Passworttabelle leakt, knacken Angreifer sie offline mit Wortlisten und vorberechneten Tabellen. Ein eindeutiges Salt stoppt die vorberechneten Tabellen, und ein langsamer Hash macht jeden Rateversuch teurer. Ein starker Hash rettet aber kein schwaches, leicht zu erratendes Passwort."
    }
  },
  {
    "id": "IAM-05",
    "section": "IAM",
    "likelihood": 2,
    "impact": 4,
    "askWho": [
      "FAC",
      "ITOPS"
    ],
    "refs": [
      "ISO:A.7.2",
      "CSF:PR.AA-06",
      "53:PE-3",
      "PCI:9.2.1.1"
    ],
    "tldr": "Physical controls stop, detect and respond to break-ins at data centers, HSM rooms and branches.",
    "question": "How do you control who enters data centers, HSM and key ceremony rooms and network closets? Do you use badges with fingerprints, double doors, cameras and visitor logs? How fast is a leaver's badge turned off?",
    "actions": [
      "Walk from the outside fence to the building, the data hall and the HSM cage, and note what deters, prevents, detects and responds at each layer.",
      "Cameras should cover every entrance to sensitive areas, footage should be kept at least 3 months, and entry logs should be reviewed.",
      "Look at the visitor logs: are visitors escorted and do they return badges?",
      "Badges must be turned off on the employee's last day.",
      "Improvement: send badge logs to the SIEM to link physical and online access, for example a VPN login from abroad while the same badge is used in Cairo."
    ],
    "evidence": [
      "Site access list",
      "Camera settings",
      "Visitor logs",
      "Badge removal report"
    ],
    "justification": "Online controls mean little if someone can walk out with a disk or plug a device into a switch. The HSM rooms hold the master keys that protect every card and payment message.",
    "presenter": 1,
    "ar": {
      "tldr": "الضوابط المادية تمنع الاقتحام وتكتشفه وتستجيب له في مراكز البيانات وغرف HSM والفروع.",
      "question": "كيف تتحكمون في من يدخل مراكز البيانات وغرف HSM ومراسم المفاتيح وخزائن الشبكة؟ هل تستخدمون بطاقات دخول مع البصمة، وأبوابًا مزدوجة، وكاميرات، وسجلات زوار؟ ما مدى سرعة إلغاء بطاقة الموظف المغادر؟",
      "actions": [
        "امشِ من السور الخارجي إلى المبنى ثم قاعة البيانات ثم قفص HSM، وسجّل ما يردع ويمنع ويكتشف ويستجيب في كل طبقة.",
        "يجب أن تغطي الكاميرات كل مداخل المناطق الحساسة، وأن تُحفظ التسجيلات 3 أشهر على الأقل، وأن تُراجع سجلات الدخول.",
        "راجع سجلات الزوار: هل يرافق أحدٌ الزوار وهل يعيدون بطاقاتهم؟",
        "يجب إلغاء البطاقات في آخر يوم عمل للموظف.",
        "إرسال سجلات البطاقات إلى نظام SIEM لربط الدخول المادي بالدخول الإلكتروني، مثل تسجيل دخول VPN من الخارج بينما تُستخدم نفس البطاقة في القاهرة."
      ],
      "evidence": [
        "قائمة صلاحيات دخول المواقع",
        "إعدادات الكاميرات",
        "سجلات الزوار",
        "تقرير إلغاء البطاقات"
      ],
      "justification": "الضوابط الإلكترونية لا قيمة كبيرة لها إذا استطاع شخص الخروج بقرص صلب أو توصيل جهاز بمحوّل الشبكة. غرف HSM تحتوي على المفاتيح الرئيسية التي تحمي كل بطاقة وكل رسالة دفع."
    },
    "de": {
      "tldr": "Physische Kontrollen verhindern, erkennen und beantworten Einbrüche in Rechenzentren, HSM-Räumen und Filialen.",
      "question": "Wie kontrollieren Sie, wer Rechenzentren, HSM- und Schlüsselzeremonie-Räume und Netzwerkschränke betritt? Nutzen Sie Ausweise mit Fingerabdruck, Doppeltüren, Kameras und Besucherprotokolle? Wie schnell wird der Ausweis einer ausscheidenden Person deaktiviert?",
      "actions": [
        "Gehen Sie vom Außenzaun zum Gebäude, zum Rechenzentrumssaal und zum HSM-Käfig und notieren Sie, was auf jeder Ebene abschreckt, verhindert, erkennt und reagiert.",
        "Kameras sollten jeden Zugang zu sensiblen Bereichen abdecken, Aufnahmen mindestens 3 Monate aufbewahrt und Zutrittsprotokolle geprüft werden.",
        "Sehen Sie sich die Besucherprotokolle an: Werden Besucher begleitet und geben sie ihre Ausweise zurück?",
        "Ausweise müssen am letzten Arbeitstag deaktiviert werden.",
        "Ausweisprotokolle an das SIEM senden, um physischen und Online-Zugriff zu verknüpfen, z. B. eine VPN-Anmeldung aus dem Ausland, während derselbe Ausweis in Kairo genutzt wird."
      ],
      "evidence": [
        "Liste der Standortzugänge",
        "Kameraeinstellungen",
        "Besucherprotokolle",
        "Bericht zur Ausweisdeaktivierung"
      ],
      "justification": "Online-Kontrollen bringen wenig, wenn jemand mit einer Festplatte hinausgehen oder ein Gerät an einen Switch anschließen kann. Die HSM-Räume enthalten die Master-Schlüssel, die jede Karte und jede Zahlungsnachricht schützen."
    }
  },
  {
    "id": "IAM-06",
    "section": "IAM",
    "likelihood": 3,
    "impact": 4,
    "askWho": [
      "APPSEC",
      "DEVOPS"
    ],
    "refs": [
      "ISO:A.5.17",
      "CSF:PR.AA-01",
      "53:IA-5(7)",
      "PCI:8.6.2"
    ],
    "tldr": "System and API accounts are listed, their secrets are kept in a vault, and secrets are never written in code.",
    "question": "Are app, service and API accounts listed with an owner and blocked from normal login where possible? Are their secrets kept in a vault, not in source code or config files?",
    "actions": [
      "Run a secret scanning tool on the code repositories, or read its latest results, to find passwords, keys and tokens in code.",
      "System accounts shouldn't be able to log in like normal users. If one must, it needs tight control.",
      "Find out how often service secrets are changed and who can read them in the vault.",
      "Improvement: short-lived identities (mutual TLS certificates or signed tokens) instead of fixed secrets."
    ],
    "evidence": [
      "Service account list",
      "Secret scan report",
      "Vault access policy"
    ],
    "justification": "Open banking APIs mean many more system accounts. One secret pushed to a code repository can expose every customer record, and keys kept next to the data they protect don't protect anything.",
    "presenter": 1,
    "ar": {
      "tldr": "حسابات الأنظمة وواجهات API مُدرجة في قائمة، وأسرارها محفوظة في خزنة، ولا تُكتب الأسرار أبدًا داخل الكود.",
      "question": "هل حسابات التطبيقات والخدمات وواجهات API مُدرجة مع مالك لكل منها، وممنوعة من تسجيل الدخول العادي حيثما أمكن؟ هل أسرارها محفوظة في خزنة، وليس في الكود المصدري أو ملفات الإعدادات؟",
      "actions": [
        "شغّل أداة فحص الأسرار على مستودعات الكود، أو اقرأ آخر نتائجها، للعثور على كلمات مرور ومفاتيح ورموز داخل الكود.",
        "يجب ألا تستطيع حسابات الأنظمة تسجيل الدخول كمستخدمين عاديين. وإذا كان ذلك ضروريًا، فيجب ضبطه بإحكام.",
        "اعرف كم مرة تُغيَّر أسرار الخدمات ومن يستطيع قراءتها في الخزنة.",
        "هويات قصيرة العمر (شهادات mutual TLS أو رموز موقّعة) بدلًا من الأسرار الثابتة."
      ],
      "evidence": [
        "قائمة حسابات الخدمات",
        "تقرير فحص الأسرار",
        "سياسة الوصول إلى الخزنة"
      ],
      "justification": "واجهات الخدمات المصرفية المفتوحة تعني حسابات أنظمة أكثر بكثير. سرّ واحد يُرفع إلى مستودع كود قد يكشف كل سجلات العملاء، والمفاتيح المحفوظة بجانب البيانات التي تحميها لا تحمي شيئًا."
    },
    "de": {
      "tldr": "System- und API-Konten sind erfasst, ihre Geheimnisse liegen in einem Tresor und werden nie in den Code geschrieben.",
      "question": "Sind Anwendungs-, Dienst- und API-Konten mit einem Verantwortlichen erfasst und wo möglich für normale Anmeldungen gesperrt? Liegen ihre Geheimnisse in einem Tresor und nicht im Quellcode oder in Konfigurationsdateien?",
      "actions": [
        "Lassen Sie ein Secret-Scanning-Werkzeug über die Code-Repositories laufen oder lesen Sie dessen letzte Ergebnisse, um Passwörter, Schlüssel und Tokens im Code zu finden.",
        "Systemkonten sollten sich nicht wie normale Benutzer anmelden können. Falls doch nötig, braucht es strenge Kontrolle.",
        "Finden Sie heraus, wie oft Dienstgeheimnisse geändert werden und wer sie im Tresor lesen kann.",
        "Kurzlebige Identitäten (Mutual-TLS-Zertifikate oder signierte Tokens) statt fester Geheimnisse."
      ],
      "evidence": [
        "Liste der Dienstkonten",
        "Bericht des Secret-Scans",
        "Zugriffsrichtlinie des Tresors"
      ],
      "justification": "Open-Banking-APIs bedeuten viel mehr Systemkonten. Ein einziges in ein Code-Repository hochgeladenes Geheimnis kann alle Kundendaten offenlegen, und Schlüssel, die neben den geschützten Daten liegen, schützen gar nichts."
    }
  },
  {
    "id": "NET-01",
    "section": "NET",
    "likelihood": 4,
    "impact": 5,
    "askWho": [
      "NET",
      "CISO"
    ],
    "refs": [
      "ISO:A.8.22",
      "CSF:PR.IR-01",
      "53:SC-7",
      "PCI:1.3.1",
      "PCI:1.2.7",
      "PCI:11.4.5"
    ],
    "tldr": "The card environment is separated, only needed traffic is allowed, and the separation is tested.",
    "question": "Is the card data environment separated from staff, guest and partner networks by firewalls whose rules are written, justified and block everything else by default? Are the rules reviewed at least every 6 months, and was the separation pen tested in the last 12 months?",
    "actions": [
      "Get the firewall and cloud security group rules. Any any-to-any rule, or rule with no written reason, is a finding.",
      "Traffic in and out of the card environment should be limited to named business needs, with everything else blocked.",
      "Ask for the latest segmentation pen test and proof that its findings were fixed.",
      "Users, servers, admin interfaces and guest Wi-Fi should be on separate VLANs or subnets.",
      "Improvement: split the core banking and card switch layers into smaller zones to control traffic between servers."
    ],
    "evidence": [
      "Firewall rules with reasons",
      "Rule review records",
      "Segmentation test report"
    ],
    "justification": "On a flat network one phished laptop can reach the card switch. Separation makes both the attack surface and the audit scope smaller, and blocking by default means a forgotten case stays closed.",
    "presenter": 1,
    "ar": {
      "tldr": "بيئة البطاقات معزولة، ويُسمح فقط بالحركة المطلوبة، ويتم اختبار هذا العزل.",
      "question": "هل بيئة بيانات البطاقات معزولة عن شبكات الموظفين والضيوف والشركاء بجدران حماية قواعدها مكتوبة ومبررة وتمنع كل ما عداها افتراضيًا؟ هل تُراجع القواعد كل 6 أشهر على الأقل، وهل تم اختبار العزل باختبار اختراق خلال آخر 12 شهرًا؟",
      "actions": [
        "احصل على قواعد جدران الحماية ومجموعات الأمان في السحابة. أي قاعدة any-to-any أو قاعدة بدون سبب مكتوب تُعتبر ملاحظة.",
        "يجب أن تقتصر الحركة من وإلى بيئة البطاقات على احتياجات عمل محددة بالاسم، مع منع كل ما عداها.",
        "اطلب أحدث اختبار اختراق للعزل وإثبات إصلاح نتائجه.",
        "يجب أن يكون المستخدمون والخوادم وواجهات الإدارة وشبكة Wi-Fi للضيوف على شبكات VLAN أو شبكات فرعية منفصلة.",
        "تقسيم طبقتي الخدمات المصرفية الأساسية ومحوّل البطاقات إلى مناطق أصغر للتحكم في الحركة بين الخوادم."
      ],
      "evidence": [
        "قواعد جدار الحماية مع أسبابها",
        "سجلات مراجعة القواعد",
        "تقرير اختبار العزل"
      ],
      "justification": "في الشبكة المسطحة، جهاز لابتوب واحد تعرّض للتصيد يمكنه الوصول إلى محوّل البطاقات. العزل يصغّر سطح الهجوم ونطاق التدقيق معًا، والمنع الافتراضي يعني أن أي حالة منسية تبقى مغلقة."
    },
    "de": {
      "tldr": "Die Kartenumgebung ist abgetrennt, nur nötiger Verkehr ist erlaubt, und die Trennung wird getestet.",
      "question": "Ist die Kartendatenumgebung von Mitarbeiter-, Gäste- und Partnernetzen durch Firewalls getrennt, deren Regeln dokumentiert, begründet und standardmäßig alles andere blockieren? Werden die Regeln mindestens alle 6 Monate geprüft, und wurde die Trennung in den letzten 12 Monaten mit einem Penetrationstest geprüft?",
      "actions": [
        "Holen Sie die Regeln der Firewalls und Cloud-Sicherheitsgruppen ein. Jede Any-to-Any-Regel oder Regel ohne schriftliche Begründung ist ein Befund.",
        "Der Verkehr in die und aus der Kartenumgebung sollte auf benannte geschäftliche Zwecke beschränkt sein, alles andere blockiert.",
        "Fordern Sie den letzten Segmentierungs-Penetrationstest und den Nachweis an, dass seine Befunde behoben wurden.",
        "Benutzer, Server, Admin-Oberflächen und Gäste-WLAN sollten in getrennten VLANs oder Subnetzen liegen.",
        "Kernbanken- und Kartenswitch-Ebene in kleinere Zonen aufteilen, um den Verkehr zwischen Servern zu kontrollieren."
      ],
      "evidence": [
        "Firewall-Regeln mit Begründungen",
        "Protokolle der Regelprüfungen",
        "Bericht zum Segmentierungstest"
      ],
      "justification": "In einem flachen Netzwerk kann ein einziger gephishter Laptop den Kartenswitch erreichen. Segmentierung verkleinert sowohl die Angriffsfläche als auch den Prüfumfang, und Standardblockierung bedeutet, dass ein vergessener Fall geschlossen bleibt."
    }
  },
  {
    "id": "NET-02",
    "section": "NET",
    "likelihood": 3,
    "impact": 4,
    "askWho": [
      "NET"
    ],
    "refs": [
      "ISO:A.8.20",
      "CSF:PR.IR-01",
      "53:IA-3",
      "PCI:2.2.1"
    ],
    "tldr": "Switches block ARP spoofing and fake DHCP servers, which allow man-in-the-middle attacks.",
    "question": "On branch and data center switches, are Dynamic ARP Inspection, DHCP snooping and port security on? Do key gateways use static ARP entries where possible, and are unused ports turned off?",
    "actions": [
      "Look at the settings of a few branch and data center switches for DHCP snooping, Dynamic ARP Inspection and port security with MAC limits.",
      "Unused ports should be shut down and put in an isolated VLAN that goes nowhere.",
      "Ask if ARP and fake DHCP alerts reach the SOC.",
      "Improvement: 802.1X, so only approved devices can join the network."
    ],
    "evidence": [
      "Switch settings",
      "Port list",
      "Network alerts"
    ],
    "justification": "ARP keeps no state and accepts replies nobody asked for, so any hacked branch PC can quietly route traffic through itself to spy, change data or steal sessions. Checking ARP at the switch stops this at the source.",
    "presenter": 2,
    "ar": {
      "tldr": "محوّلات الشبكة تمنع انتحال ARP وخوادم DHCP المزيفة، اللذين يسمحان بهجمات الرجل في المنتصف.",
      "question": "على محوّلات الفروع ومراكز البيانات، هل خصائص Dynamic ARP Inspection وDHCP snooping وport security مفعّلة؟ هل تستخدم البوابات المهمة مدخلات ARP ثابتة حيثما أمكن، وهل المنافذ غير المستخدمة مغلقة؟",
      "actions": [
        "افحص إعدادات بعض محوّلات الفروع ومراكز البيانات بحثًا عن DHCP snooping وDynamic ARP Inspection وport security مع حدود لعناوين MAC.",
        "يجب إغلاق المنافذ غير المستخدمة ووضعها في شبكة VLAN معزولة لا تؤدي إلى أي مكان.",
        "اسأل هل تصل تنبيهات ARP وDHCP المزيف إلى مركز العمليات الأمنية (SOC).",
        "معيار 802.1X، بحيث لا تنضم إلى الشبكة إلا الأجهزة المعتمدة."
      ],
      "evidence": [
        "إعدادات المحوّلات",
        "قائمة المنافذ",
        "تنبيهات الشبكة"
      ],
      "justification": "بروتوكول ARP لا يحتفظ بحالة ويقبل ردودًا لم يطلبها أحد، لذلك يستطيع أي جهاز مخترق في فرع أن يمرر الحركة عبر نفسه بهدوء للتجسس أو تغيير البيانات أو سرقة الجلسات. فحص ARP عند المحوّل يوقف ذلك من المصدر."
    },
    "de": {
      "tldr": "Switches blockieren ARP-Spoofing und gefälschte DHCP-Server, die Man-in-the-Middle-Angriffe ermöglichen.",
      "question": "Sind auf Filial- und Rechenzentrums-Switches Dynamic ARP Inspection, DHCP Snooping und Port Security aktiv? Nutzen wichtige Gateways wo möglich statische ARP-Einträge, und sind ungenutzte Ports abgeschaltet?",
      "actions": [
        "Prüfen Sie die Einstellungen einiger Filial- und Rechenzentrums-Switches auf DHCP Snooping, Dynamic ARP Inspection und Port Security mit MAC-Limits.",
        "Ungenutzte Ports sollten abgeschaltet und in ein isoliertes VLAN gelegt werden, das nirgendwohin führt.",
        "Fragen Sie, ob ARP- und DHCP-Spoofing-Alarme beim SOC ankommen.",
        "802.1X, damit nur zugelassene Geräte dem Netzwerk beitreten können."
      ],
      "evidence": [
        "Switch-Einstellungen",
        "Portliste",
        "Netzwerkalarme"
      ],
      "justification": "ARP speichert keinen Zustand und akzeptiert Antworten, um die niemand gebeten hat. So kann jeder gehackte Filial-PC den Verkehr unbemerkt über sich selbst leiten, um mitzulesen, Daten zu ändern oder Sitzungen zu stehlen. Eine ARP-Prüfung am Switch stoppt das an der Quelle."
    }
  },
  {
    "id": "NET-03",
    "section": "NET",
    "likelihood": 4,
    "impact": 4,
    "askWho": [
      "NET",
      "DIGI",
      "ISP"
    ],
    "refs": [
      "ISO:A.8.6",
      "CSF:PR.IR-04",
      "53:SC-5",
      "PCI:6.4.2"
    ],
    "tldr": "Online and mobile banking stay up during flood (DDoS) attacks on the network, protocol and app layers.",
    "question": "Do you have DDoS cleaning from your ISP or a cloud provider, SYN flood protection like SYN cookies, and rate limits with a web application firewall against HTTP floods? When did you last test it?",
    "actions": [
      "Read the DDoS contract: cleaning capacity, how fast they promise to stop an attack, and whether it is always on or turned on when needed.",
      "Edge routers should drop directed broadcasts, and SYN cookies or shorter half-open timeouts should be on.",
      "Look at the WAF rules, bot rules and rate limits on the login and transfer APIs (HTTP floods and slow connection attacks).",
      "Ask for proof of a DDoS drill in the last 12 months.",
      "Improvement: capacity monitoring and auto-scaling on the API gateway."
    ],
    "evidence": [
      "DDoS contract",
      "Edge and WAF settings",
      "Last DDoS drill report"
    ],
    "justification": "Staying online matters as much as keeping data secret. A few hours down on salary day hurts trust and may have to be reported to the regulator, and floods are often used to hide fraud happening at the same time.",
    "presenter": 2,
    "ar": {
      "tldr": "تبقى الخدمات المصرفية عبر الإنترنت والموبايل متاحة أثناء هجمات الإغراق (DDoS) على طبقات الشبكة والبروتوكول والتطبيق.",
      "question": "هل لديكم خدمة تنظيف حركة DDoS من مزوّد الإنترنت أو مزوّد سحابي، وحماية من إغراق SYN مثل SYN cookies، وحدود للطلبات مع جدار حماية لتطبيقات الويب (WAF) ضد إغراق HTTP؟ متى اختبرتم ذلك آخر مرة؟",
      "actions": [
        "اقرأ عقد خدمة DDoS: سعة التنظيف، وسرعة إيقاف الهجوم المتعهَّد بها، وهل الخدمة تعمل دائمًا أم تُفعَّل عند الحاجة.",
        "يجب أن تُسقط موجّهات الحافة البث الموجَّه (directed broadcasts)، وأن تكون SYN cookies أو مهلات أقصر للاتصالات نصف المفتوحة مفعّلة.",
        "راجع قواعد WAF وقواعد الروبوتات وحدود الطلبات على واجهات API لتسجيل الدخول والتحويلات (إغراق HTTP وهجمات الاتصالات البطيئة).",
        "اطلب إثبات إجراء تمرين DDoS خلال آخر 12 شهرًا.",
        "مراقبة السعة والتوسع التلقائي على بوابة API."
      ],
      "evidence": [
        "عقد خدمة DDoS",
        "إعدادات الحافة وWAF",
        "تقرير آخر تمرين DDoS"
      ],
      "justification": "البقاء متاحًا مهم بقدر الحفاظ على سرية البيانات. بضع ساعات من التوقف يوم صرف الرواتب تضر بالثقة وقد يلزم إبلاغ الجهة الرقابية عنها، وغالبًا ما يُستخدم الإغراق لإخفاء احتيال يحدث في نفس الوقت."
    },
    "de": {
      "tldr": "Online- und Mobile-Banking bleiben bei Flutangriffen (DDoS) auf Netzwerk-, Protokoll- und Anwendungsebene erreichbar.",
      "question": "Haben Sie eine DDoS-Bereinigung durch Ihren Internetanbieter oder einen Cloud-Anbieter, Schutz gegen SYN-Floods wie SYN-Cookies und Ratenbegrenzungen mit einer Web Application Firewall gegen HTTP-Floods? Wann haben Sie das zuletzt getestet?",
      "actions": [
        "Lesen Sie den DDoS-Vertrag: Bereinigungskapazität, zugesagte Reaktionszeit und ob der Schutz immer aktiv ist oder bei Bedarf eingeschaltet wird.",
        "Edge-Router sollten Directed Broadcasts verwerfen, und SYN-Cookies oder kürzere Timeouts für halboffene Verbindungen sollten aktiv sein.",
        "Prüfen Sie WAF-Regeln, Bot-Regeln und Ratenlimits für die Login- und Überweisungs-APIs (HTTP-Floods und Slow-Connection-Angriffe).",
        "Fordern Sie den Nachweis einer DDoS-Übung in den letzten 12 Monaten an.",
        "Kapazitätsüberwachung und automatische Skalierung am API-Gateway."
      ],
      "evidence": [
        "DDoS-Vertrag",
        "Edge- und WAF-Einstellungen",
        "Bericht der letzten DDoS-Übung"
      ],
      "justification": "Erreichbarkeit ist so wichtig wie die Vertraulichkeit der Daten. Ein paar Stunden Ausfall am Gehaltstag schaden dem Vertrauen und müssen eventuell der Aufsicht gemeldet werden, und Flutangriffe werden oft genutzt, um gleichzeitigen Betrug zu verschleiern."
    }
  },
  {
    "id": "NET-04",
    "section": "NET",
    "likelihood": 2,
    "impact": 3,
    "askWho": [
      "NET"
    ],
    "refs": [
      "ISO:A.6.7",
      "CSF:PR.IR-01",
      "53:AC-18(1)",
      "PCI:11.2.1"
    ],
    "tldr": "Office Wi-Fi uses business-grade encryption, and remote access uses a VPN with device certificates.",
    "question": "Is office Wi-Fi on WPA3-Enterprise, or WPA2-Enterprise with 802.1X? Is guest Wi-Fi separated from internal networks? Do you scan for fake access points, and does the VPN use device certificates plus MFA?",
    "actions": [
      "Check the wireless controller: encryption type, 802.1X and guest separation.",
      "Ask for the fake access point scans from the last 4 quarters.",
      "The VPN should use device certificates from the bank's own CA plus MFA, with split tunneling off for admin access.",
      "Improvement: zero trust access per app instead of a full network VPN."
    ],
    "evidence": [
      "Wireless settings",
      "Access point scans",
      "VPN profile"
    ],
    "justification": "Wi-Fi signals go outside the building, and a fake access point plugged in at a branch skips the firewall completely. Device certificates tie each device to an identity and stop a man-in-the-middle from pretending to be the VPN gateway.",
    "presenter": 2,
    "ar": {
      "tldr": "شبكة Wi-Fi في المكاتب تستخدم تشفيرًا من فئة الأعمال، والدخول عن بُعد يتم عبر VPN مع شهادات للأجهزة.",
      "question": "هل شبكة Wi-Fi في المكاتب تعمل بـ WPA3-Enterprise، أو WPA2-Enterprise مع 802.1X؟ هل شبكة الضيوف معزولة عن الشبكات الداخلية؟ هل تفحصون وجود نقاط وصول مزيفة، وهل تستخدم VPN شهادات الأجهزة مع MFA؟",
      "actions": [
        "افحص وحدة التحكم اللاسلكية: نوع التشفير، و802.1X، وعزل شبكة الضيوف.",
        "اطلب فحوصات نقاط الوصول المزيفة لآخر 4 أرباع سنة.",
        "يجب أن تستخدم VPN شهادات أجهزة صادرة من جهة الإصدار (CA) الخاصة بالبنك مع MFA، مع إيقاف split tunneling للدخول الإداري.",
        "وصول بمبدأ انعدام الثقة (zero trust) لكل تطبيق بدلًا من VPN للشبكة كاملة."
      ],
      "evidence": [
        "إعدادات الشبكة اللاسلكية",
        "فحوصات نقاط الوصول",
        "ملف إعدادات VPN"
      ],
      "justification": "إشارات Wi-Fi تخرج خارج المبنى، ونقطة وصول مزيفة موصولة في فرع تتجاوز جدار الحماية بالكامل. شهادات الأجهزة تربط كل جهاز بهوية وتمنع من في المنتصف من انتحال بوابة VPN."
    },
    "de": {
      "tldr": "Das Büro-WLAN nutzt Verschlüsselung für Unternehmen, und Fernzugriff läuft über ein VPN mit Gerätezertifikaten.",
      "question": "Läuft das Büro-WLAN mit WPA3-Enterprise oder WPA2-Enterprise mit 802.1X? Ist das Gäste-WLAN von internen Netzen getrennt? Suchen Sie nach gefälschten Access Points, und nutzt das VPN Gerätezertifikate plus MFA?",
      "actions": [
        "Prüfen Sie den WLAN-Controller: Verschlüsselungsart, 802.1X und Trennung des Gästenetzes.",
        "Fordern Sie die Scans nach gefälschten Access Points der letzten 4 Quartale an.",
        "Das VPN sollte Gerätezertifikate der bankeigenen CA plus MFA verwenden, mit deaktiviertem Split Tunneling für Admin-Zugriffe.",
        "Zero-Trust-Zugriff pro Anwendung statt eines VPN für das gesamte Netzwerk."
      ],
      "evidence": [
        "WLAN-Einstellungen",
        "Access-Point-Scans",
        "VPN-Profil"
      ],
      "justification": "WLAN-Signale reichen über das Gebäude hinaus, und ein gefälschter Access Point in einer Filiale umgeht die Firewall vollständig. Gerätezertifikate binden jedes Gerät an eine Identität und verhindern, dass ein Man-in-the-Middle sich als VPN-Gateway ausgibt."
    }
  },
  {
    "id": "NET-05",
    "section": "NET",
    "likelihood": 3,
    "impact": 4,
    "askWho": [
      "SOC",
      "NET",
      "MSSP"
    ],
    "refs": [
      "ISO:A.8.16",
      "CSF:DE.CM-01",
      "53:SI-4",
      "PCI:11.5.1"
    ],
    "tldr": "Traffic into and inside the card environment is watched for attacks in real time.",
    "question": "Are intrusion detection or prevention sensors placed at the edge of the card environment and at key points inside? Are signatures up to date, and do alerts go to a 24/7 SOC that can block an IP or end a session?",
    "actions": [
      "Compare the sensor map with the network diagram and look for blind spots, including encrypted traffic between servers.",
      "Look at the last signature update date on every sensor.",
      "Follow 3 recent high alerts from detection to closure and time the response.",
      "Improvement: behavior baselines to catch lateral movement and data theft that signatures miss."
    ],
    "evidence": [
      "Sensor map",
      "Update status",
      "Alert samples"
    ],
    "justification": "Prevention fails sooner or later, and detection limits how long an attacker stays hidden. Without monitoring points, a breach of the card environment can go unseen for months.",
    "presenter": 2,
    "ar": {
      "tldr": "تُراقَب الحركة الداخلة إلى بيئة البطاقات وداخلها بحثًا عن الهجمات في الوقت الفعلي.",
      "question": "هل توجد أجهزة استشعار لكشف أو منع التسلل عند حافة بيئة البطاقات وفي نقاط مهمة داخلها؟ هل التواقيع محدّثة، وهل تصل التنبيهات إلى مركز عمليات أمنية (SOC) يعمل 24/7 ويستطيع حظر عنوان IP أو إنهاء جلسة؟",
      "actions": [
        "قارن خريطة أجهزة الاستشعار بمخطط الشبكة وابحث عن النقاط العمياء، بما في ذلك الحركة المشفرة بين الخوادم.",
        "تحقق من تاريخ آخر تحديث للتواقيع على كل جهاز استشعار.",
        "تتبّع 3 تنبيهات عالية حديثة من لحظة الاكتشاف حتى الإغلاق وقِس زمن الاستجابة.",
        "خطوط أساس للسلوك لاكتشاف التنقل الجانبي وسرقة البيانات التي لا تكتشفها التواقيع."
      ],
      "evidence": [
        "خريطة أجهزة الاستشعار",
        "حالة التحديثات",
        "عينات من التنبيهات"
      ],
      "justification": "الوقاية تفشل عاجلًا أو آجلًا، والاكتشاف يحدّ من المدة التي يبقى فيها المهاجم مختبئًا. بدون نقاط مراقبة، قد يمر اختراق بيئة البطاقات دون أن يلاحظه أحد لشهور."
    },
    "de": {
      "tldr": "Der Verkehr in die und innerhalb der Kartenumgebung wird in Echtzeit auf Angriffe überwacht.",
      "question": "Gibt es Sensoren zur Angriffserkennung oder -abwehr am Rand der Kartenumgebung und an wichtigen Punkten darin? Sind die Signaturen aktuell, und gehen Alarme an ein 24/7-SOC, das eine IP blockieren oder eine Sitzung beenden kann?",
      "actions": [
        "Vergleichen Sie die Sensorkarte mit dem Netzwerkdiagramm und suchen Sie nach blinden Flecken, auch beim verschlüsselten Verkehr zwischen Servern.",
        "Prüfen Sie das Datum des letzten Signatur-Updates auf jedem Sensor.",
        "Verfolgen Sie 3 aktuelle hohe Alarme von der Erkennung bis zum Abschluss und messen Sie die Reaktionszeit.",
        "Verhaltens-Baselines, um seitliche Bewegungen und Datendiebstahl zu erkennen, die Signaturen übersehen."
      ],
      "evidence": [
        "Sensorkarte",
        "Update-Status",
        "Alarmbeispiele"
      ],
      "justification": "Prävention versagt früher oder später, und Erkennung begrenzt, wie lange ein Angreifer unentdeckt bleibt. Ohne Überwachungspunkte kann ein Einbruch in die Kartenumgebung monatelang unbemerkt bleiben."
    }
  },
  {
    "id": "AVM-01",
    "section": "AVM",
    "likelihood": 3,
    "impact": 4,
    "askWho": [
      "ITOPS",
      "CISO"
    ],
    "refs": [
      "ISO:A.5.9",
      "CSF:ID.AM-01",
      "53:CM-8",
      "PCI:12.5.1",
      "PCI:12.3.4"
    ],
    "tldr": "Every device, app and cloud service is listed with an owner and support status.",
    "question": "Do you keep an automatic, up-to-date list of hardware, software, cloud services and PCI scope systems, with owner, purpose and support or end-of-life status?",
    "actions": [
      "Run a network discovery scan and compare it with the list. Every unknown device is a finding.",
      "Ask for the end-of-life software list and the yearly technology review with replacement plans.",
      "SaaS subscriptions and cloud accounts should be on the list too, not only servers in the building.",
      "Improvement: connect the CMDB's automatic discovery to the vulnerability scanner so new assets are scanned right away."
    ],
    "evidence": [
      "Asset list (CMDB)",
      "Discovery scan",
      "End-of-life list"
    ],
    "justification": "Assets nobody manages are assets nobody patches. Everything else in this checklist, from scanning to encryption to logging, depends on knowing what exists.",
    "presenter": 2,
    "ar": {
      "tldr": "كل جهاز وتطبيق وخدمة سحابية مُدرج في قائمة مع مالكه وحالة الدعم الخاصة به.",
      "question": "هل تحتفظون بقائمة آلية ومحدّثة للأجهزة والبرمجيات والخدمات السحابية والأنظمة الداخلة في نطاق PCI، مع المالك والغرض وحالة الدعم أو انتهاء العمر الافتراضي؟",
      "actions": [
        "شغّل فحصًا لاكتشاف الشبكة وقارنه بالقائمة. كل جهاز غير معروف يُعتبر ملاحظة.",
        "اطلب قائمة البرمجيات المنتهي دعمها، والمراجعة السنوية للتقنيات مع خطط الاستبدال.",
        "يجب أن تكون اشتراكات SaaS والحسابات السحابية في القائمة أيضًا، وليس فقط الخوادم داخل المبنى.",
        "ربط الاكتشاف الآلي في قاعدة بيانات إدارة الإعدادات (CMDB) بأداة فحص الثغرات، حتى تُفحص الأصول الجديدة فورًا."
      ],
      "evidence": [
        "قائمة الأصول (CMDB)",
        "فحص الاكتشاف",
        "قائمة الأنظمة المنتهي دعمها"
      ],
      "justification": "الأصول التي لا يديرها أحد هي أصول لا يحدّثها أحد. كل شيء آخر في هذه القائمة، من الفحص إلى التشفير إلى السجلات، يعتمد على معرفة ما هو موجود."
    },
    "de": {
      "tldr": "Jedes Gerät, jede Anwendung und jeder Cloud-Dienst ist mit Verantwortlichem und Support-Status erfasst.",
      "question": "Führen Sie eine automatische, aktuelle Liste von Hardware, Software, Cloud-Diensten und Systemen im PCI-Scope, mit Verantwortlichem, Zweck und Support- bzw. End-of-Life-Status?",
      "actions": [
        "Führen Sie einen Netzwerk-Discovery-Scan durch und vergleichen Sie ihn mit der Liste. Jedes unbekannte Gerät ist ein Befund.",
        "Fordern Sie die Liste der Software ohne Herstellersupport und die jährliche Technologieprüfung mit Ersatzplänen an.",
        "SaaS-Abonnements und Cloud-Konten sollten ebenfalls auf der Liste stehen, nicht nur Server im Gebäude.",
        "Die automatische Erkennung der CMDB mit dem Schwachstellenscanner verbinden, damit neue Assets sofort gescannt werden."
      ],
      "evidence": [
        "Asset-Liste (CMDB)",
        "Discovery-Scan",
        "End-of-Life-Liste"
      ],
      "justification": "Assets, die niemand verwaltet, patcht auch niemand. Alles andere in dieser Checkliste, vom Scannen über Verschlüsselung bis zur Protokollierung, hängt davon ab, zu wissen, was existiert."
    }
  },
  {
    "id": "AVM-02",
    "section": "AVM",
    "likelihood": 5,
    "impact": 5,
    "askWho": [
      "ITOPS",
      "SOC"
    ],
    "refs": [
      "ISO:A.8.8",
      "CSF:ID.RA-01",
      "53:RA-5",
      "PCI:6.3.3",
      "PCI:11.3.1",
      "PCI:11.3.2"
    ],
    "tldr": "Weaknesses are found at least every quarter, and critical patches are installed within 1 month.",
    "question": "Do you run logged-in internal scans and external scans by an Approved Scanning Vendor at least every 3 months and after big changes? Are findings ranked by risk, and are critical patches installed within 1 month of release?",
    "actions": [
      "Get the internal and external scans of the last 4 quarters. There should be a passing external scan for each quarter.",
      "Pick 10 critical vulnerabilities and count the days from the vendor's patch to installation.",
      "Every delayed patch needs a backup control, an owner and an end date.",
      "Vulnerabilities that attackers are already using should be patched before the normal cycle.",
      "Improvement: continuous scanning that ranks fixes by how easy they are to exploit and how important the asset is."
    ],
    "evidence": [
      "Quarterly scans",
      "Patch times",
      "Exception list"
    ],
    "justification": "Most breaches use weaknesses that already have a fix, and the time from disclosure to mass attacks is now a few days. Slow patching leaves open doors that attackers find with automatic scans.",
    "presenter": 2,
    "ar": {
      "tldr": "تُكتشف الثغرات مرة كل ربع سنة على الأقل، وتُثبَّت التحديثات الحرجة خلال شهر واحد.",
      "question": "هل تُجرون فحوصات داخلية بحسابات مسجّلة وفحوصات خارجية بواسطة مورّد فحص معتمد (ASV) كل 3 أشهر على الأقل وبعد التغييرات الكبيرة؟ هل تُرتَّب النتائج حسب الخطورة، وهل تُثبَّت التحديثات الحرجة خلال شهر من صدورها؟",
      "actions": [
        "احصل على الفحوصات الداخلية والخارجية لآخر 4 أرباع سنة. يجب وجود فحص خارجي ناجح لكل ربع.",
        "اختر 10 ثغرات حرجة واحسب عدد الأيام من صدور التحديث من المورّد حتى تثبيته.",
        "كل تحديث متأخر يحتاج إلى ضابط رقابي بديل ومالك وتاريخ انتهاء.",
        "الثغرات التي يستغلها المهاجمون بالفعل يجب سدّها قبل الدورة العادية.",
        "فحص مستمر يرتّب الإصلاحات حسب سهولة الاستغلال وأهمية الأصل."
      ],
      "evidence": [
        "الفحوصات الربع سنوية",
        "أوقات تثبيت التحديثات",
        "قائمة الاستثناءات"
      ],
      "justification": "معظم الاختراقات تستغل ثغرات لها إصلاح بالفعل، والوقت من الإعلان عن الثغرة حتى الهجمات الواسعة أصبح بضعة أيام. التحديث البطيء يترك أبوابًا مفتوحة يجدها المهاجمون بالفحص الآلي."
    },
    "de": {
      "tldr": "Schwachstellen werden mindestens quartalsweise gesucht, und kritische Patches werden innerhalb eines Monats installiert.",
      "question": "Führen Sie mindestens alle 3 Monate und nach großen Änderungen authentifizierte interne Scans und externe Scans durch einen zugelassenen Scan-Anbieter (ASV) durch? Werden Befunde nach Risiko geordnet, und werden kritische Patches innerhalb eines Monats nach Veröffentlichung installiert?",
      "actions": [
        "Holen Sie die internen und externen Scans der letzten 4 Quartale ein. Für jedes Quartal sollte ein bestandener externer Scan vorliegen.",
        "Wählen Sie 10 kritische Schwachstellen und zählen Sie die Tage vom Hersteller-Patch bis zur Installation.",
        "Jeder verzögerte Patch braucht eine Ersatzkontrolle, einen Verantwortlichen und ein Enddatum.",
        "Schwachstellen, die Angreifer bereits ausnutzen, sollten vor dem normalen Zyklus gepatcht werden.",
        "Kontinuierliches Scannen, das Behebungen danach ordnet, wie leicht sie ausnutzbar sind und wie wichtig das Asset ist."
      ],
      "evidence": [
        "Quartalsscans",
        "Patch-Zeiten",
        "Ausnahmeliste"
      ],
      "justification": "Die meisten Angriffe nutzen Schwachstellen, für die es bereits einen Fix gibt, und die Zeit von der Veröffentlichung bis zu Massenangriffen beträgt heute nur wenige Tage. Langsames Patchen lässt Türen offen, die Angreifer mit automatischen Scans finden."
    }
  },
  {
    "id": "AVM-03",
    "section": "AVM",
    "likelihood": 4,
    "impact": 4,
    "askWho": [
      "ITOPS",
      "NET"
    ],
    "refs": [
      "ISO:A.8.9",
      "CSF:PR.PS-01",
      "53:CM-6",
      "PCI:2.2.1",
      "PCI:2.2.2"
    ],
    "tldr": "Systems are built from hardened setups, with default settings changed and extra services removed.",
    "question": "Are servers, databases, network devices and cloud resources built from written hardening standards based on industry benchmarks? Are vendor default accounts changed or turned off, extra services removed, and changes to settings detected?",
    "actions": [
      "Compare 5 live servers with their approved baseline and write down every difference.",
      "Try vendor default passwords on network devices, camera recorders and printers.",
      "Debug modes, sample apps and test pages should be off in production.",
      "Ask if file integrity or setting change monitoring sends an alert on changes nobody approved.",
      "Improvement: infrastructure as code with automatic policy checks before release."
    ],
    "evidence": [
      "Hardening standards",
      "Baseline report",
      "Change alerts"
    ],
    "justification": "Default passwords and forgotten debug modes are classic weaknesses. Every extra service is more code that can break, so a smaller and simpler setup is easier to check and harder to attack.",
    "presenter": 2,
    "ar": {
      "tldr": "تُبنى الأنظمة من إعدادات مُحصّنة، مع تغيير الإعدادات الافتراضية وإزالة الخدمات الزائدة.",
      "question": "هل تُبنى الخوادم وقواعد البيانات وأجهزة الشبكة والموارد السحابية وفق معايير تحصين مكتوبة مبنية على مقاييس معتمدة في الصناعة؟ هل تُغيَّر أو تُعطَّل حسابات المورّد الافتراضية، وتُزال الخدمات الزائدة، ويتم اكتشاف أي تغيير في الإعدادات؟",
      "actions": [
        "قارن 5 خوادم فعلية بخط الأساس المعتمد لها واكتب كل اختلاف.",
        "جرّب كلمات المرور الافتراضية للمورّد على أجهزة الشبكة ومسجّلات الكاميرات والطابعات.",
        "يجب إيقاف أوضاع التصحيح (debug) والتطبيقات التجريبية وصفحات الاختبار في بيئة الإنتاج.",
        "اسأل هل ترسل مراقبة سلامة الملفات أو تغييرات الإعدادات تنبيهًا عند أي تغيير لم يوافق عليه أحد.",
        "البنية التحتية ككود (infrastructure as code) مع فحوصات آلية للسياسات قبل الإطلاق."
      ],
      "evidence": [
        "معايير التحصين",
        "تقرير خط الأساس",
        "تنبيهات التغيير"
      ],
      "justification": "كلمات المرور الافتراضية وأوضاع التصحيح المنسية ثغرات كلاسيكية. كل خدمة إضافية تعني كودًا إضافيًا قد يتعطل، لذا فالإعداد الأصغر والأبسط أسهل في الفحص وأصعب في الاختراق."
    },
    "de": {
      "tldr": "Systeme werden aus gehärteten Konfigurationen gebaut, Standardeinstellungen geändert und überflüssige Dienste entfernt.",
      "question": "Werden Server, Datenbanken, Netzwerkgeräte und Cloud-Ressourcen nach schriftlichen Härtungsstandards auf Basis von Branchen-Benchmarks aufgebaut? Werden Standardkonten der Hersteller geändert oder deaktiviert, überflüssige Dienste entfernt und Konfigurationsänderungen erkannt?",
      "actions": [
        "Vergleichen Sie 5 produktive Server mit ihrer genehmigten Baseline und notieren Sie jede Abweichung.",
        "Probieren Sie Standardpasswörter der Hersteller an Netzwerkgeräten, Kamerarekordern und Druckern aus.",
        "Debug-Modi, Beispielanwendungen und Testseiten sollten in der Produktion abgeschaltet sein.",
        "Fragen Sie, ob die Überwachung der Dateiintegrität oder von Konfigurationsänderungen bei nicht genehmigten Änderungen einen Alarm auslöst.",
        "Infrastructure as Code mit automatischen Richtlinienprüfungen vor dem Release."
      ],
      "evidence": [
        "Härtungsstandards",
        "Baseline-Bericht",
        "Änderungsalarme"
      ],
      "justification": "Standardpasswörter und vergessene Debug-Modi sind klassische Schwachstellen. Jeder zusätzliche Dienst ist mehr Code, der fehlerhaft sein kann. Eine kleinere und einfachere Konfiguration ist leichter zu prüfen und schwerer anzugreifen."
    }
  },
  {
    "id": "AVM-04",
    "section": "AVM",
    "likelihood": 3,
    "impact": 4,
    "askWho": [
      "APPSEC",
      "CISO"
    ],
    "refs": [
      "ISO:A.8.29",
      "53:CA-8",
      "PCI:11.4.2",
      "PCI:11.4.3",
      "PCI:6.2.4"
    ],
    "tldr": "Independent pen tests and secure coding tests cover the network, mobile app and APIs.",
    "question": "Do qualified, independent testers run internal and external pen tests at least every 12 months and after big changes, including the mobile banking app and APIs? Are serious findings retested and closed? Is security testing part of development?",
    "actions": [
      "Read the pen test method: network and app layers, internal and external, and segmentation.",
      "Look at the dates of the last tests and the retest proof for each serious finding.",
      "Code scanning should run in the release pipeline, and critical findings should stop a release.",
      "Developers need training on common attacks like injection, broken access control and wrong use of encryption.",
      "Improvement: a bug bounty program and a yearly red team test."
    ],
    "evidence": [
      "Pen test and retest reports",
      "Pipeline scan results",
      "Secure coding standard"
    ],
    "justification": "In security you have to show that something can't happen, which is much harder than showing it can. Scanners find known weaknesses, but skilled testers chain them together like real attackers do.",
    "presenter": 2,
    "ar": {
      "tldr": "اختبارات اختراق مستقلة واختبارات للبرمجة الآمنة تغطي الشبكة وتطبيق الموبايل وواجهات API.",
      "question": "هل يُجري مختبرون مؤهلون ومستقلون اختبارات اختراق داخلية وخارجية كل 12 شهرًا على الأقل وبعد التغييرات الكبيرة، بما في ذلك تطبيق الخدمات المصرفية عبر الموبايل وواجهات API؟ هل يُعاد اختبار النتائج الخطيرة وإغلاقها؟ هل الاختبار الأمني جزء من التطوير؟",
      "actions": [
        "اقرأ منهجية اختبار الاختراق: طبقتا الشبكة والتطبيق، داخليًا وخارجيًا، والعزل.",
        "تحقق من تواريخ آخر الاختبارات ومن إثبات إعادة الاختبار لكل نتيجة خطيرة.",
        "يجب تشغيل فحص الكود في مسار الإطلاق (pipeline)، ويجب أن توقف النتائج الحرجة عملية الإطلاق.",
        "يحتاج المطورون إلى تدريب على الهجمات الشائعة مثل الحقن (injection) وضعف التحكم في الوصول والاستخدام الخاطئ للتشفير.",
        "برنامج مكافآت اكتشاف الثغرات (bug bounty) واختبار فريق أحمر (red team) سنوي."
      ],
      "evidence": [
        "تقارير اختبار الاختراق وإعادة الاختبار",
        "نتائج فحص مسار الإطلاق",
        "معيار البرمجة الآمنة"
      ],
      "justification": "في الأمن عليك أن تثبت أن شيئًا ما لا يمكن أن يحدث، وهذا أصعب بكثير من إثبات أنه ممكن. أدوات الفحص تجد الثغرات المعروفة، لكن المختبرين المهرة يربطونها معًا كما يفعل المهاجمون الحقيقيون."
    },
    "de": {
      "tldr": "Unabhängige Penetrationstests und Tests auf sichere Programmierung decken Netzwerk, Mobile App und APIs ab.",
      "question": "Führen qualifizierte, unabhängige Tester mindestens alle 12 Monate und nach großen Änderungen interne und externe Penetrationstests durch, einschließlich der Mobile-Banking-App und der APIs? Werden schwere Befunde erneut getestet und geschlossen? Ist Sicherheitstesten Teil der Entwicklung?",
      "actions": [
        "Lesen Sie die Methodik des Penetrationstests: Netzwerk- und Anwendungsebene, intern und extern sowie Segmentierung.",
        "Prüfen Sie die Daten der letzten Tests und den Nachtest-Nachweis für jeden schweren Befund.",
        "Code-Scans sollten in der Release-Pipeline laufen, und kritische Befunde sollten ein Release stoppen.",
        "Entwickler brauchen Schulungen zu häufigen Angriffen wie Injection, fehlerhafter Zugriffskontrolle und falschem Einsatz von Verschlüsselung.",
        "Ein Bug-Bounty-Programm und ein jährlicher Red-Team-Test."
      ],
      "evidence": [
        "Berichte zu Penetrationstests und Nachtests",
        "Ergebnisse der Pipeline-Scans",
        "Standard für sichere Programmierung"
      ],
      "justification": "In der Sicherheit muss man zeigen, dass etwas nicht passieren kann, und das ist viel schwerer als zu zeigen, dass es passieren kann. Scanner finden bekannte Schwachstellen, aber erfahrene Tester verketten sie wie echte Angreifer."
    }
  },
  {
    "id": "AVM-05",
    "section": "AVM",
    "likelihood": 4,
    "impact": 4,
    "askWho": [
      "ITOPS",
      "SOC"
    ],
    "refs": [
      "ISO:A.8.7",
      "53:SI-3",
      "53:CM-7(5)",
      "PCI:5.2.1",
      "PCI:5.2.3",
      "PCI:5.3.1"
    ],
    "tldr": "All devices and servers run up-to-date EDR, and critical servers only run approved software.",
    "question": "Is EDR or anti-malware on every device and server, updated automatically and watched centrally? Are systems marked as not at risk checked again? Can critical servers like the card switch and SWIFT machines run only approved apps?",
    "actions": [
      "Compare the EDR coverage report with the asset list and list every unprotected system.",
      "Make sure agents update automatically and a local admin can't just turn them off.",
      "Ask if response actions were tested: isolate device, stop process, quarantine file, undo changes.",
      "Only signed, approved programs should run on the card switch and SWIFT servers.",
      "Improvement: one view for device, network and identity alerts (XDR)."
    ],
    "evidence": [
      "EDR coverage report",
      "Allowed apps policy",
      "Response test"
    ],
    "justification": "Ransomware and banking trojans start on devices. Allowing only approved apps on critical servers stops unknown code from running at all, instead of trying to recognize every bad program.",
    "presenter": 2,
    "ar": {
      "tldr": "كل الأجهزة والخوادم تعمل بأداة EDR محدّثة، والخوادم الحرجة لا تشغّل إلا البرمجيات المعتمدة.",
      "question": "هل توجد أداة EDR أو مكافحة برمجيات خبيثة على كل جهاز وخادم، تتحدث تلقائيًا وتُراقَب مركزيًا؟ هل يُعاد فحص الأنظمة المصنفة على أنها غير معرّضة للخطر؟ هل يمكن للخوادم الحرجة مثل محوّل البطاقات وأجهزة SWIFT تشغيل التطبيقات المعتمدة فقط؟",
      "actions": [
        "قارن تقرير تغطية EDR بقائمة الأصول واكتب كل نظام غير محمي.",
        "تأكد من أن الوكلاء (agents) يتحدثون تلقائيًا وأن المسؤول المحلي لا يستطيع إيقافهم ببساطة.",
        "اسأل هل تم اختبار إجراءات الاستجابة: عزل الجهاز، إيقاف العملية، حجر الملف، التراجع عن التغييرات.",
        "يجب ألا تعمل على خوادم محوّل البطاقات وSWIFT إلا البرامج الموقّعة والمعتمدة.",
        "واجهة واحدة لتنبيهات الأجهزة والشبكة والهوية (XDR)."
      ],
      "evidence": [
        "تقرير تغطية EDR",
        "سياسة التطبيقات المسموح بها",
        "اختبار الاستجابة"
      ],
      "justification": "برامج الفدية وأحصنة طروادة المصرفية تبدأ من الأجهزة. السماح بالتطبيقات المعتمدة فقط على الخوادم الحرجة يمنع أي كود غير معروف من العمل أصلًا، بدلًا من محاولة التعرف على كل برنامج ضار."
    },
    "de": {
      "tldr": "Alle Geräte und Server haben aktuelles EDR, und kritische Server führen nur genehmigte Software aus.",
      "question": "Ist EDR oder Anti-Malware auf jedem Gerät und Server installiert, wird automatisch aktualisiert und zentral überwacht? Werden als ungefährdet eingestufte Systeme erneut geprüft? Können kritische Server wie der Kartenswitch und die SWIFT-Rechner nur genehmigte Anwendungen ausführen?",
      "actions": [
        "Vergleichen Sie den EDR-Abdeckungsbericht mit der Asset-Liste und listen Sie jedes ungeschützte System auf.",
        "Stellen Sie sicher, dass Agenten sich automatisch aktualisieren und ein lokaler Admin sie nicht einfach abschalten kann.",
        "Fragen Sie, ob Reaktionsmaßnahmen getestet wurden: Gerät isolieren, Prozess stoppen, Datei in Quarantäne, Änderungen rückgängig machen.",
        "Auf den Kartenswitch- und SWIFT-Servern sollten nur signierte, genehmigte Programme laufen.",
        "Eine gemeinsame Ansicht für Geräte-, Netzwerk- und Identitätsalarme (XDR)."
      ],
      "evidence": [
        "EDR-Abdeckungsbericht",
        "Richtlinie für erlaubte Anwendungen",
        "Reaktionstest"
      ],
      "justification": "Ransomware und Banking-Trojaner beginnen auf Geräten. Nur genehmigte Anwendungen auf kritischen Servern zuzulassen verhindert, dass unbekannter Code überhaupt läuft, anstatt zu versuchen, jedes Schadprogramm zu erkennen."
    }
  },
  {
    "id": "DPE-01",
    "section": "DPE",
    "likelihood": 4,
    "impact": 5,
    "askWho": [
      "DBA",
      "CARD",
      "CISO"
    ],
    "refs": [
      "ISO:A.8.24",
      "53:SC-28(1)",
      "PCI:3.2.1",
      "PCI:3.3.1",
      "PCI:3.5.1",
      "PCI:3.5.1.2"
    ],
    "tldr": "Card numbers are never stored in plain text, and sensitive card data is not kept after a payment is approved.",
    "question": "Wherever card numbers (PAN) are stored, in databases, files, logs or backups, are they unreadable (tokens, truncation, keyed hashing or strong encryption)? Are CVV, PIN and full track data never kept after approval, and is old card data deleted based on a retention policy?",
    "actions": [
      "Scan app logs, exports and backups for card numbers in plain text, or ask for the latest scan.",
      "Look at the token vault design: tokens have no math link to the card number, and turning a token back into a card number is tightly limited.",
      "Any hash of a card number must use a key (like HMAC). A plain hash is a finding.",
      "Full disk encryption can't be the only protection for card numbers on servers, because it only protects a disk that is turned off.",
      "Card data past its retention period should be deleted every quarter, and sensitive card data should never be written to disk."
    ],
    "evidence": [
      "Card data scan",
      "Token design",
      "Deletion logs"
    ],
    "justification": "Stored card numbers are what attackers want most. A plain hash of a 16-digit card number can be cracked by trying every option because most digits are predictable, so only a keyed hash or a token removes the value. Full disk encryption doesn't stop an attacker who is already logged in.",
    "presenter": 2,
    "ar": {
      "tldr": "لا تُخزَّن أرقام البطاقات أبدًا كنص واضح، ولا يُحتفظ ببيانات البطاقة الحساسة بعد الموافقة على الدفع.",
      "question": "أينما تُخزَّن أرقام البطاقات (PAN)، في قواعد البيانات أو الملفات أو السجلات أو النسخ الاحتياطية، هل هي غير قابلة للقراءة (رموز tokens، أو اقتطاع، أو تجزئة بمفتاح، أو تشفير قوي)؟ هل لا يُحتفظ أبدًا برمز CVV وPIN وبيانات المسار الكاملة بعد الموافقة، وهل تُحذف بيانات البطاقات القديمة وفق سياسة احتفاظ؟",
      "actions": [
        "افحص سجلات التطبيقات والملفات المُصدَّرة والنسخ الاحتياطية بحثًا عن أرقام بطاقات كنص واضح، أو اطلب آخر فحص.",
        "راجع تصميم خزنة الرموز (token vault): لا توجد علاقة رياضية بين الرمز ورقم البطاقة، وتحويل الرمز إلى رقم بطاقة محدود بشدة.",
        "أي تجزئة لرقم البطاقة يجب أن تستخدم مفتاحًا (مثل HMAC). التجزئة العادية تُعتبر ملاحظة.",
        "لا يمكن أن يكون تشفير القرص الكامل هو الحماية الوحيدة لأرقام البطاقات على الخوادم، لأنه يحمي القرص فقط عندما يكون مطفأً.",
        "يجب حذف بيانات البطاقات التي تجاوزت مدة الاحتفاظ كل ربع سنة، ويجب عدم كتابة بيانات البطاقة الحساسة على القرص أبدًا."
      ],
      "evidence": [
        "فحص بيانات البطاقات",
        "تصميم الرموز",
        "سجلات الحذف"
      ],
      "justification": "أرقام البطاقات المخزنة هي أكثر ما يريده المهاجمون. التجزئة العادية لرقم بطاقة من 16 رقمًا يمكن كسرها بتجربة كل الاحتمالات لأن معظم الأرقام متوقعة، لذلك فقط التجزئة بمفتاح أو الرمز يزيلان القيمة. تشفير القرص الكامل لا يوقف مهاجمًا سجّل دخوله بالفعل."
    },
    "de": {
      "tldr": "Kartennummern werden nie im Klartext gespeichert, und sensible Kartendaten werden nach der Zahlungsfreigabe nicht aufbewahrt.",
      "question": "Sind Kartennummern (PAN) überall, wo sie gespeichert werden, in Datenbanken, Dateien, Logs oder Backups, unlesbar (Tokens, Kürzung, Hashing mit Schlüssel oder starke Verschlüsselung)? Werden CVV, PIN und vollständige Spurdaten nach der Freigabe nie aufbewahrt, und werden alte Kartendaten gemäß einer Aufbewahrungsrichtlinie gelöscht?",
      "actions": [
        "Durchsuchen Sie App-Logs, Exporte und Backups nach Kartennummern im Klartext oder fordern Sie den letzten Scan an.",
        "Prüfen Sie das Design des Token-Tresors: Tokens haben keine mathematische Verbindung zur Kartennummer, und die Rückwandlung eines Tokens in eine Kartennummer ist stark eingeschränkt.",
        "Jeder Hash einer Kartennummer muss einen Schlüssel verwenden (wie HMAC). Ein einfacher Hash ist ein Befund.",
        "Vollständige Festplattenverschlüsselung darf nicht der einzige Schutz für Kartennummern auf Servern sein, da sie nur eine ausgeschaltete Festplatte schützt.",
        "Kartendaten nach Ablauf der Aufbewahrungsfrist sollten quartalsweise gelöscht werden, und sensible Kartendaten sollten nie auf die Festplatte geschrieben werden."
      ],
      "evidence": [
        "Kartendaten-Scan",
        "Token-Design",
        "Löschprotokolle"
      ],
      "justification": "Gespeicherte Kartennummern sind das, was Angreifer am meisten wollen. Ein einfacher Hash einer 16-stelligen Kartennummer lässt sich durch Ausprobieren aller Möglichkeiten knacken, weil die meisten Ziffern vorhersehbar sind. Nur ein Hash mit Schlüssel oder ein Token entfernt den Wert. Festplattenverschlüsselung stoppt keinen Angreifer, der bereits angemeldet ist."
    }
  },
  {
    "id": "DPE-02",
    "section": "DPE",
    "likelihood": 3,
    "impact": 4,
    "askWho": [
      "APPSEC",
      "DBA",
      "CARD"
    ],
    "refs": [
      "ISO:A.8.11",
      "53:SA-3(2)",
      "PCI:3.4.1",
      "PCI:6.5.5",
      "PCI:6.5.6"
    ],
    "tldr": "Staff only see masked card numbers, and test systems use masked, token or fake data.",
    "question": "Are card numbers masked on screens and reports so that at most the BIN and last 4 digits show, unless someone has a written need? Do development, test and analytics systems use only masked, token or fake data?",
    "actions": [
      "Look at call center and back office screens, and list every role that can see full card numbers and why.",
      "Take a sample from the test database and look for real customer data.",
      "Go through the masking method for each field: swapping for names, shuffling within a column, small random changes for balances and birth dates, blanking for free text. This keeps test data realistic without exposing it.",
      "Test data and test accounts must be removed before a release goes live.",
      "Improvement: an automatic masking job that refreshes test systems from production."
    ],
    "evidence": [
      "Masking rules",
      "Roles that see full card numbers",
      "Test data process"
    ],
    "justification": "Test systems are weakly protected and shared with many developers and vendors. Masking keeps the data useful for testing but removes what makes it worth stealing.",
    "presenter": 3,
    "ar": {
      "tldr": "يرى الموظفون فقط أرقام بطاقات مُقنّعة، وتستخدم أنظمة الاختبار بيانات مُقنّعة أو رموزًا أو بيانات وهمية.",
      "question": "هل تُقنَّع أرقام البطاقات على الشاشات والتقارير بحيث لا يظهر إلا BIN وآخر 4 أرقام كحد أقصى، ما لم يكن لدى الشخص حاجة مكتوبة؟ هل تستخدم أنظمة التطوير والاختبار والتحليلات بيانات مُقنّعة أو رموزًا أو بيانات وهمية فقط؟",
      "actions": [
        "راجع شاشات مركز الاتصال والمكاتب الخلفية، واكتب كل دور يستطيع رؤية أرقام البطاقات الكاملة وسبب ذلك.",
        "خذ عينة من قاعدة بيانات الاختبار وابحث عن بيانات عملاء حقيقية.",
        "راجع طريقة التقنيع لكل حقل: الاستبدال للأسماء، الخلط داخل العمود، تغييرات عشوائية صغيرة للأرصدة وتواريخ الميلاد، والمسح للنصوص الحرة. هذا يُبقي بيانات الاختبار واقعية دون كشفها.",
        "يجب حذف بيانات الاختبار وحسابات الاختبار قبل إطلاق أي إصدار للإنتاج.",
        "مهمة تقنيع آلية تحدّث أنظمة الاختبار من بيئة الإنتاج."
      ],
      "evidence": [
        "قواعد التقنيع",
        "الأدوار التي ترى أرقام البطاقات الكاملة",
        "إجراء بيانات الاختبار"
      ],
      "justification": "أنظمة الاختبار محمية بشكل ضعيف ومشتركة مع كثير من المطورين والموردين. التقنيع يُبقي البيانات مفيدة للاختبار لكنه يزيل ما يجعلها تستحق السرقة."
    },
    "de": {
      "tldr": "Mitarbeitende sehen nur maskierte Kartennummern, und Testsysteme nutzen maskierte, tokenisierte oder künstliche Daten.",
      "question": "Werden Kartennummern auf Bildschirmen und in Berichten so maskiert, dass höchstens die BIN und die letzten 4 Ziffern sichtbar sind, sofern niemand einen dokumentierten Bedarf hat? Nutzen Entwicklungs-, Test- und Analysesysteme nur maskierte, tokenisierte oder künstliche Daten?",
      "actions": [
        "Sehen Sie sich Callcenter- und Backoffice-Bildschirme an und listen Sie jede Rolle auf, die volle Kartennummern sehen kann, samt Grund.",
        "Nehmen Sie eine Stichprobe aus der Testdatenbank und suchen Sie nach echten Kundendaten.",
        "Gehen Sie die Maskierungsmethode für jedes Feld durch: Ersetzen bei Namen, Mischen innerhalb einer Spalte, kleine zufällige Änderungen bei Salden und Geburtsdaten, Leeren bei Freitext. So bleiben Testdaten realistisch, ohne etwas preiszugeben.",
        "Testdaten und Testkonten müssen entfernt werden, bevor ein Release live geht.",
        "Ein automatischer Maskierungsjob, der Testsysteme aus der Produktion aktualisiert."
      ],
      "evidence": [
        "Maskierungsregeln",
        "Rollen mit Sicht auf volle Kartennummern",
        "Prozess für Testdaten"
      ],
      "justification": "Testsysteme sind schwach geschützt und werden mit vielen Entwicklern und Lieferanten geteilt. Maskierung hält die Daten für Tests nützlich, entfernt aber das, was sie stehlenswert macht."
    }
  },
  {
    "id": "DPE-03",
    "section": "DPE",
    "likelihood": 3,
    "impact": 5,
    "askWho": [
      "DBA",
      "CLOUD",
      "ITOPS"
    ],
    "refs": [
      "ISO:A.8.24",
      "CSF:PR.DS-01",
      "53:SC-28",
      "53:SC-13",
      "PCI:3.5.1"
    ],
    "tldr": "Data is encrypted at the right level: field or app level for the most valuable data, full disk for laptops and drives.",
    "question": "Which encryption protects customer data at rest: field, column or app level for core banking and card data, full disk for laptops and USB drives, encrypted backups and VM snapshots, bank-managed keys in the cloud? Are only approved algorithms and modes used?",
    "actions": [
      "Make a table of every data store with its encryption level, algorithm, mode and where the key is kept.",
      "Weak choices to look for: ECB mode, DES or 3DES, RC4, reused IVs or nonces, and home-made algorithms. We expect AES-256 in a mode like GCM.",
      "Backups and VM snapshots should be encrypted, with their keys stored away from the backups.",
      "Cloud buckets must block public access and use bank-managed keys. Laptops need full disk encryption with a password before boot.",
      "Improvement: an automatic scan of all encryption in use, to make changing algorithms easier later."
    ],
    "evidence": [
      "Encryption table",
      "Cloud storage policy",
      "Backup settings"
    ],
    "justification": "Each level stops a different attacker. Full disk encryption protects a lost laptop, but once the system is on the data is readable, while app level encryption still protects data if the database is hacked. ECB mode shows patterns because the same block always encrypts the same way, and security must depend on keeping the key secret, not the algorithm.",
    "presenter": 3,
    "ar": {
      "tldr": "تُشفَّر البيانات بالمستوى المناسب: على مستوى الحقل أو التطبيق للبيانات الأعلى قيمة، والقرص الكامل لأجهزة اللابتوب ووحدات التخزين.",
      "question": "ما التشفير الذي يحمي بيانات العملاء المخزنة: على مستوى الحقل أو العمود أو التطبيق لبيانات الخدمات المصرفية الأساسية والبطاقات، والقرص الكامل لأجهزة اللابتوب ووحدات USB، ونسخ احتياطية ولقطات أجهزة افتراضية مشفرة، ومفاتيح يديرها البنك في السحابة؟ هل تُستخدم فقط الخوارزميات والأنماط المعتمدة؟",
      "actions": [
        "أنشئ جدولًا لكل مخزن بيانات يبين مستوى التشفير والخوارزمية والنمط ومكان حفظ المفتاح.",
        "خيارات ضعيفة يجب البحث عنها: نمط ECB، وDES أو 3DES، وRC4، وإعادة استخدام IV أو nonce، والخوارزميات المصنوعة داخليًا. نتوقع AES-256 بنمط مثل GCM.",
        "يجب تشفير النسخ الاحتياطية ولقطات الأجهزة الافتراضية، مع حفظ مفاتيحها بعيدًا عن النسخ الاحتياطية.",
        "يجب أن تمنع حاويات التخزين السحابية الوصول العام وأن تستخدم مفاتيح يديرها البنك. وتحتاج أجهزة اللابتوب إلى تشفير القرص الكامل مع كلمة مرور قبل الإقلاع.",
        "فحص آلي لكل أنواع التشفير المستخدمة، لتسهيل تغيير الخوارزميات لاحقًا."
      ],
      "evidence": [
        "جدول التشفير",
        "سياسة التخزين السحابي",
        "إعدادات النسخ الاحتياطي"
      ],
      "justification": "كل مستوى يوقف مهاجمًا مختلفًا. تشفير القرص الكامل يحمي اللابتوب المفقود، لكن بمجرد تشغيل النظام تصبح البيانات مقروءة، بينما يظل التشفير على مستوى التطبيق يحمي البيانات إذا اختُرقت قاعدة البيانات. نمط ECB يكشف الأنماط لأن نفس الكتلة تُشفَّر دائمًا بنفس الطريقة، ويجب أن يعتمد الأمان على سرية المفتاح وليس الخوارزمية."
    },
    "de": {
      "tldr": "Daten werden auf der richtigen Ebene verschlüsselt: Feld- oder Anwendungsebene für die wertvollsten Daten, vollständige Festplatte für Laptops und Laufwerke.",
      "question": "Welche Verschlüsselung schützt gespeicherte Kundendaten: Feld-, Spalten- oder Anwendungsebene für Kernbanken- und Kartendaten, vollständige Festplattenverschlüsselung für Laptops und USB-Laufwerke, verschlüsselte Backups und VM-Snapshots, von der Bank verwaltete Schlüssel in der Cloud? Werden nur genehmigte Algorithmen und Modi verwendet?",
      "actions": [
        "Erstellen Sie eine Tabelle aller Datenspeicher mit Verschlüsselungsebene, Algorithmus, Modus und Speicherort des Schlüssels.",
        "Schwache Optionen, nach denen zu suchen ist: ECB-Modus, DES oder 3DES, RC4, wiederverwendete IVs oder Nonces und selbst entwickelte Algorithmen. Wir erwarten AES-256 in einem Modus wie GCM.",
        "Backups und VM-Snapshots sollten verschlüsselt sein, mit Schlüsseln, die getrennt von den Backups gespeichert sind.",
        "Cloud-Buckets müssen öffentlichen Zugriff blockieren und von der Bank verwaltete Schlüssel nutzen. Laptops brauchen vollständige Festplattenverschlüsselung mit Passwort vor dem Systemstart.",
        "Ein automatischer Scan aller genutzten Verschlüsselungen, um spätere Algorithmuswechsel zu erleichtern."
      ],
      "evidence": [
        "Verschlüsselungstabelle",
        "Cloud-Speicherrichtlinie",
        "Backup-Einstellungen"
      ],
      "justification": "Jede Ebene stoppt einen anderen Angreifer. Festplattenverschlüsselung schützt einen verlorenen Laptop, aber sobald das System läuft, sind die Daten lesbar, während Verschlüsselung auf Anwendungsebene die Daten auch bei einer gehackten Datenbank schützt. Der ECB-Modus zeigt Muster, weil derselbe Block immer gleich verschlüsselt wird, und die Sicherheit muss auf der Geheimhaltung des Schlüssels beruhen, nicht des Algorithmus."
    }
  },
  {
    "id": "DPE-04",
    "section": "DPE",
    "likelihood": 2,
    "impact": 4,
    "askWho": [
      "ITOPS",
      "FAC",
      "VRM"
    ],
    "refs": [
      "ISO:A.7.14",
      "ISO:A.8.10",
      "53:MP-6",
      "PCI:9.4.7",
      "PCI:9.4.6"
    ],
    "tldr": "Data and drives are destroyed so they can't be recovered when no longer needed.",
    "question": "When servers, disks, ATMs, HSMs, phones or paper records are retired, how is the data destroyed (crypto erase, overwriting, degaussing or shredding)? Do you keep certificates of destruction, also from disposal vendors?",
    "actions": [
      "Read the wiping process for each media type. SSDs need crypto erase or physical destruction, hard disks need overwriting or degaussing, and paper needs cross-cut shredding.",
      "Pick 5 recent destruction certificates and match their serial numbers with the asset list.",
      "Encryption keys of retired cloud systems should be destroyed.",
      "Improvement: test a few wiped drives with a forensic tool."
    ],
    "evidence": [
      "Wiping procedure",
      "Destruction certificates",
      "Disposal log"
    ],
    "justification": "Pressing delete only removes the pointer and the data can still be recovered with forensic tools. Overwriting doesn't work well on SSDs because of how they spread writes, so crypto erase or destruction is needed.",
    "presenter": 3,
    "ar": {
      "tldr": "تُتلف البيانات ووحدات التخزين بحيث لا يمكن استرجاعها عندما لا تعود هناك حاجة إليها.",
      "question": "عند إخراج الخوادم أو الأقراص أو أجهزة الصراف الآلي أو HSM أو الهواتف أو السجلات الورقية من الخدمة، كيف تُتلف البيانات (مسح تشفيري، أو الكتابة فوقها، أو إزالة المغناطيسية، أو التقطيع)؟ هل تحتفظون بشهادات إتلاف، بما فيها من موردي التخلص من الأجهزة؟",
      "actions": [
        "اقرأ إجراء المسح لكل نوع من الوسائط. أقراص SSD تحتاج إلى مسح تشفيري أو إتلاف مادي، والأقراص الصلبة تحتاج إلى الكتابة فوقها أو إزالة المغناطيسية، والورق يحتاج إلى تقطيع متقاطع.",
        "اختر 5 شهادات إتلاف حديثة وطابق أرقامها التسلسلية مع قائمة الأصول.",
        "يجب إتلاف مفاتيح التشفير الخاصة بالأنظمة السحابية المُخرجة من الخدمة.",
        "اختبار بعض الأقراص الممسوحة بأداة تحليل جنائي رقمي."
      ],
      "evidence": [
        "إجراء المسح",
        "شهادات الإتلاف",
        "سجل التخلص"
      ],
      "justification": "الضغط على حذف يزيل المؤشر فقط، ويمكن استرجاع البيانات بأدوات التحليل الجنائي. الكتابة فوق البيانات لا تعمل جيدًا على أقراص SSD بسبب طريقة توزيعها للكتابة، لذلك يلزم المسح التشفيري أو الإتلاف."
    },
    "de": {
      "tldr": "Daten und Datenträger werden so vernichtet, dass sie nicht wiederhergestellt werden können, wenn sie nicht mehr benötigt werden.",
      "question": "Wie werden Daten vernichtet, wenn Server, Festplatten, Geldautomaten, HSMs, Telefone oder Papierakten ausgemustert werden (kryptografisches Löschen, Überschreiben, Entmagnetisieren oder Schreddern)? Bewahren Sie Vernichtungszertifikate auf, auch von Entsorgungsdienstleistern?",
      "actions": [
        "Lesen Sie das Löschverfahren für jede Medienart. SSDs brauchen kryptografisches Löschen oder physische Zerstörung, Festplatten Überschreiben oder Entmagnetisieren, und Papier braucht Partikelschnitt-Schredder.",
        "Wählen Sie 5 aktuelle Vernichtungszertifikate und gleichen Sie deren Seriennummern mit der Asset-Liste ab.",
        "Verschlüsselungsschlüssel ausgemusterter Cloud-Systeme sollten vernichtet werden.",
        "Einige gelöschte Laufwerke mit einem Forensik-Werkzeug testen."
      ],
      "evidence": [
        "Löschverfahren",
        "Vernichtungszertifikate",
        "Entsorgungsprotokoll"
      ],
      "justification": "Das Drücken von Löschen entfernt nur den Verweis, und die Daten lassen sich mit Forensik-Werkzeugen wiederherstellen. Überschreiben funktioniert bei SSDs wegen der Art, wie sie Schreibvorgänge verteilen, schlecht, daher sind kryptografisches Löschen oder Zerstörung nötig."
    }
  },
  {
    "id": "DPE-05",
    "section": "DPE",
    "likelihood": 3,
    "impact": 3,
    "askWho": [
      "SOC",
      "MAIL",
      "DPO"
    ],
    "refs": [
      "ISO:A.8.12",
      "CSF:PR.DS-02",
      "53:SC-7(10)",
      "PCI:12.10.7"
    ],
    "tldr": "Ways data can leak (email, web uploads, cloud sync, USB, printing) are watched and controlled.",
    "question": "Do DLP rules catch card numbers and national ID numbers leaving by email, web upload, cloud sync, USB and printing? Are USB drives blocked by default? What do you do when card data is found where it shouldn't be?",
    "actions": [
      "Send a fake test card number (one that passes the checksum) to an outside email and see if it gets blocked or flagged.",
      "Ask for the USB policy and the list of approved exceptions.",
      "Look at the DLP alert queue: how fast alerts are handled and how false alarms are tuned.",
      "There should be written steps for when card data turns up in an unexpected place.",
      "Improvement: user behavior analytics to flag unusual download or print volumes."
    ],
    "evidence": [
      "DLP policy",
      "USB policy",
      "DLP alerts"
    ],
    "justification": "Insiders and malware both need a way out. Controlling the exits turns silent data theft into something that is caught and stopped.",
    "presenter": 3,
    "ar": {
      "tldr": "تُراقَب وتُضبَط الطرق التي قد تتسرب منها البيانات (البريد، الرفع على الويب، المزامنة السحابية، USB، الطباعة).",
      "question": "هل تكتشف قواعد منع تسرب البيانات (DLP) أرقام البطاقات وأرقام الهوية الوطنية عند خروجها عبر البريد أو الرفع على الويب أو المزامنة السحابية أو USB أو الطباعة؟ هل وحدات USB ممنوعة افتراضيًا؟ ماذا تفعلون عند العثور على بيانات بطاقات في مكان لا يجب أن تكون فيه؟",
      "actions": [
        "أرسل رقم بطاقة اختبار وهمي (يجتاز رقم التحقق) إلى بريد خارجي وانظر هل يُمنع أو يُعلَّم.",
        "اطلب سياسة USB وقائمة الاستثناءات المعتمدة.",
        "راجع قائمة تنبيهات DLP: سرعة معالجة التنبيهات وكيفية ضبط الإنذارات الكاذبة.",
        "يجب وجود خطوات مكتوبة لما يحدث عند ظهور بيانات بطاقات في مكان غير متوقع.",
        "تحليل سلوك المستخدمين لرصد كميات التنزيل أو الطباعة غير المعتادة."
      ],
      "evidence": [
        "سياسة DLP",
        "سياسة USB",
        "تنبيهات DLP"
      ],
      "justification": "المطلعون من الداخل والبرمجيات الخبيثة كلاهما يحتاج إلى طريق للخروج. التحكم في المخارج يحوّل سرقة البيانات الصامتة إلى شيء يُكتشف ويُوقف."
    },
    "de": {
      "tldr": "Wege, über die Daten abfließen können (E-Mail, Web-Uploads, Cloud-Synchronisierung, USB, Drucken), werden überwacht und kontrolliert.",
      "question": "Erkennen DLP-Regeln Kartennummern und nationale Ausweisnummern, die per E-Mail, Web-Upload, Cloud-Synchronisierung, USB oder Druck das Haus verlassen? Sind USB-Laufwerke standardmäßig gesperrt? Was tun Sie, wenn Kartendaten an einem Ort gefunden werden, an dem sie nicht sein sollten?",
      "actions": [
        "Senden Sie eine künstliche Testkartennummer (die die Prüfziffer besteht) an eine externe E-Mail-Adresse und prüfen Sie, ob sie blockiert oder markiert wird.",
        "Fordern Sie die USB-Richtlinie und die Liste der genehmigten Ausnahmen an.",
        "Sehen Sie sich die DLP-Alarmwarteschlange an: Wie schnell werden Alarme bearbeitet und wie werden Fehlalarme reduziert?",
        "Es sollte schriftliche Schritte für den Fall geben, dass Kartendaten an einem unerwarteten Ort auftauchen.",
        "Analyse des Benutzerverhaltens, um ungewöhnliche Download- oder Druckmengen zu erkennen."
      ],
      "evidence": [
        "DLP-Richtlinie",
        "USB-Richtlinie",
        "DLP-Alarme"
      ],
      "justification": "Innentäter und Schadsoftware brauchen beide einen Weg nach draußen. Die Kontrolle der Ausgänge macht aus stillem Datendiebstahl etwas, das erkannt und gestoppt wird."
    }
  },
  {
    "id": "DIT-01",
    "section": "DIT",
    "likelihood": 4,
    "impact": 5,
    "askWho": [
      "NET",
      "APPSEC",
      "DIGI"
    ],
    "refs": [
      "ISO:A.8.24",
      "CSF:PR.DS-02",
      "53:SC-8(1)",
      "PCI:4.2.1",
      "PCI:12.3.3"
    ],
    "tldr": "All sensitive traffic uses TLS 1.2 or 1.3 with strong settings, and old protocols are off.",
    "question": "Is all card and customer data (online banking, mobile APIs, internal service calls, database connections, partner links) protected with TLS 1.2 or 1.3 and approved cipher suites with forward secrecy? Are SSL, TLS 1.0 and 1.1, RC4, 3DES and NULL or EXPORT suites turned off?",
    "actions": [
      "Scan all public endpoints and some internal ones for protocol versions, cipher suites and certificate chains.",
      "Ask for the written list of cipher suites and protocols and when it was last reviewed (it should be yearly).",
      "The mobile app must check certificates properly, with no trust-all code (certificate pinning is a plus), and websites should use HSTS.",
      "Traffic to databases and message queues should be encrypted too, ideally with mutual TLS.",
      "Improvement: a plan to move to post-quantum key exchange later."
    ],
    "evidence": [
      "TLS scan results",
      "Cipher suite list",
      "Mobile app review"
    ],
    "justification": "Encryption without checking who is on the other side lets a man-in-the-middle sit in the key exchange. Old ciphers can be broken, and forward secrecy means a stolen server key can't decrypt traffic that was recorded in the past.",
    "presenter": 3,
    "ar": {
      "tldr": "كل الحركة الحساسة تستخدم TLS 1.2 أو 1.3 بإعدادات قوية، والبروتوكولات القديمة مُعطّلة.",
      "question": "هل كل بيانات البطاقات والعملاء (الخدمات المصرفية عبر الإنترنت، واجهات API للموبايل، الاستدعاءات الداخلية بين الخدمات، اتصالات قواعد البيانات، روابط الشركاء) محمية بـ TLS 1.2 أو 1.3 ومجموعات تشفير معتمدة مع السرية التامة للأمام (forward secrecy)؟ هل SSL وTLS 1.0 و1.1 وRC4 و3DES ومجموعات NULL أو EXPORT مُعطّلة؟",
      "actions": [
        "افحص كل نقاط الاتصال العامة وبعض الداخلية لمعرفة إصدارات البروتوكول ومجموعات التشفير وسلاسل الشهادات.",
        "اطلب القائمة المكتوبة لمجموعات التشفير والبروتوكولات ومتى رُوجعت آخر مرة (يجب أن تكون سنويًا).",
        "يجب أن يتحقق تطبيق الموبايل من الشهادات بشكل صحيح، دون كود يثق بكل شيء (تثبيت الشهادة pinning ميزة إضافية)، ويجب أن تستخدم المواقع HSTS.",
        "يجب تشفير الحركة إلى قواعد البيانات وطوابير الرسائل أيضًا، ويفضل باستخدام mutual TLS.",
        "خطة للانتقال لاحقًا إلى تبادل مفاتيح مقاوم للحوسبة الكمومية."
      ],
      "evidence": [
        "نتائج فحص TLS",
        "قائمة مجموعات التشفير",
        "مراجعة تطبيق الموبايل"
      ],
      "justification": "التشفير دون التحقق من هوية الطرف الآخر يسمح لمن في المنتصف بالجلوس داخل تبادل المفاتيح. يمكن كسر الشفرات القديمة، والسرية التامة للأمام تعني أن مفتاح الخادم المسروق لا يستطيع فك تشفير حركة سُجّلت في الماضي."
    },
    "de": {
      "tldr": "Jeder sensible Datenverkehr nutzt TLS 1.2 oder 1.3 mit starken Einstellungen, und alte Protokolle sind abgeschaltet.",
      "question": "Sind alle Karten- und Kundendaten (Online-Banking, Mobile-APIs, interne Dienstaufrufe, Datenbankverbindungen, Partneranbindungen) mit TLS 1.2 oder 1.3 und genehmigten Cipher Suites mit Forward Secrecy geschützt? Sind SSL, TLS 1.0 und 1.1, RC4, 3DES sowie NULL- oder EXPORT-Suites abgeschaltet?",
      "actions": [
        "Scannen Sie alle öffentlichen und einige interne Endpunkte auf Protokollversionen, Cipher Suites und Zertifikatsketten.",
        "Fordern Sie die schriftliche Liste der Cipher Suites und Protokolle an und wann sie zuletzt geprüft wurde (sie sollte jährlich geprüft werden).",
        "Die Mobile App muss Zertifikate korrekt prüfen, ohne Code, der allem vertraut (Certificate Pinning ist ein Plus), und Websites sollten HSTS nutzen.",
        "Auch der Verkehr zu Datenbanken und Message Queues sollte verschlüsselt sein, idealerweise mit Mutual TLS.",
        "Ein Plan, später auf Post-Quanten-Schlüsselaustausch umzustellen."
      ],
      "evidence": [
        "Ergebnisse des TLS-Scans",
        "Liste der Cipher Suites",
        "Prüfung der Mobile App"
      ],
      "justification": "Verschlüsselung ohne Prüfung, wer auf der anderen Seite ist, erlaubt einem Man-in-the-Middle, sich in den Schlüsselaustausch zu setzen. Alte Verschlüsselungen können gebrochen werden, und Forward Secrecy bedeutet, dass ein gestohlener Serverschlüssel früher aufgezeichneten Verkehr nicht entschlüsseln kann."
    }
  },
  {
    "id": "DIT-02",
    "section": "DIT",
    "likelihood": 3,
    "impact": 4,
    "askWho": [
      "PKI",
      "ITOPS"
    ],
    "refs": [
      "ISO:A.8.24",
      "53:SC-17",
      "PCI:4.2.1.1",
      "PCI:4.2.1"
    ],
    "tldr": "Certificates are listed, issued by controlled CAs, watched for expiry and checked for revocation.",
    "question": "Do you keep a list of all trusted keys and certificates (public and internal) with owners and expiry dates? Is the internal root CA offline and protected by an HSM? Is every request checked before a certificate is issued, and do systems check revocation (CRL or OCSP stapling)?",
    "actions": [
      "Export the certificate list and flag anything expiring within 30 days, keys under RSA-2048 and SHA-1 signatures.",
      "Go through the CA setup: offline root, issuing CAs, certificate policy and how signing requests are approved.",
      "Trust stores should only contain approved root certificates.",
      "Test that the CRL and OCSP servers answer, and that clients fail safely when they can't check.",
      "Improvement: automatic issuing and renewal with short-lived certificates."
    ],
    "evidence": [
      "Certificate list",
      "CA policy",
      "Revocation test"
    ],
    "justification": "The CA is the base of trust: if it is hacked, an attacker can pretend to be any server. Expired certificates cause outages, and without revocation checks a stolen key stays trusted.",
    "presenter": 3,
    "ar": {
      "tldr": "الشهادات مُدرجة في قائمة، وتصدر من جهات إصدار (CA) خاضعة للرقابة، وتُراقَب صلاحيتها، ويُتحقق من إلغائها.",
      "question": "هل تحتفظون بقائمة لكل المفاتيح والشهادات الموثوقة (العامة والداخلية) مع ملّاكها وتواريخ انتهائها؟ هل جهة الإصدار الجذرية (root CA) الداخلية غير متصلة ومحمية بـ HSM؟ هل يُراجَع كل طلب قبل إصدار الشهادة، وهل تتحقق الأنظمة من الإلغاء (CRL أو OCSP stapling)؟",
      "actions": [
        "صدّر قائمة الشهادات وعلّم أي شهادة تنتهي خلال 30 يومًا، والمفاتيح الأقل من RSA-2048، والتواقيع بـ SHA-1.",
        "راجع إعداد جهة الإصدار: جذر غير متصل، جهات إصدار وسيطة، سياسة الشهادات، وكيفية الموافقة على طلبات التوقيع.",
        "يجب ألا تحتوي مخازن الثقة إلا على شهادات جذرية معتمدة.",
        "اختبر أن خوادم CRL وOCSP تستجيب، وأن العملاء يفشلون بشكل آمن عندما لا يستطيعون التحقق.",
        "إصدار وتجديد آلي بشهادات قصيرة العمر."
      ],
      "evidence": [
        "قائمة الشهادات",
        "سياسة جهة الإصدار",
        "اختبار الإلغاء"
      ],
      "justification": "جهة الإصدار هي أساس الثقة: إذا اختُرقت، يستطيع المهاجم انتحال أي خادم. الشهادات المنتهية تسبب توقف الخدمات، وبدون التحقق من الإلغاء يبقى المفتاح المسروق موثوقًا."
    },
    "de": {
      "tldr": "Zertifikate sind erfasst, werden von kontrollierten CAs ausgestellt, auf Ablauf überwacht und auf Widerruf geprüft.",
      "question": "Führen Sie eine Liste aller vertrauenswürdigen Schlüssel und Zertifikate (öffentlich und intern) mit Verantwortlichen und Ablaufdaten? Ist die interne Root-CA offline und durch ein HSM geschützt? Wird jeder Antrag vor der Ausstellung eines Zertifikats geprüft, und prüfen Systeme den Widerruf (CRL oder OCSP Stapling)?",
      "actions": [
        "Exportieren Sie die Zertifikatsliste und markieren Sie alles, was innerhalb von 30 Tagen abläuft, Schlüssel unter RSA-2048 und SHA-1-Signaturen.",
        "Gehen Sie den CA-Aufbau durch: Offline-Root, ausstellende CAs, Zertifikatsrichtlinie und wie Signaturanträge genehmigt werden.",
        "Trust Stores sollten nur genehmigte Root-Zertifikate enthalten.",
        "Testen Sie, dass CRL- und OCSP-Server antworten und dass Clients sicher scheitern, wenn sie nicht prüfen können.",
        "Automatische Ausstellung und Erneuerung mit kurzlebigen Zertifikaten."
      ],
      "evidence": [
        "Zertifikatsliste",
        "CA-Richtlinie",
        "Widerrufstest"
      ],
      "justification": "Die CA ist die Vertrauensbasis: Wird sie gehackt, kann sich ein Angreifer als jeder beliebige Server ausgeben. Abgelaufene Zertifikate verursachen Ausfälle, und ohne Widerrufsprüfung bleibt ein gestohlener Schlüssel vertrauenswürdig."
    }
  },
  {
    "id": "DIT-03",
    "section": "DIT",
    "likelihood": 3,
    "impact": 5,
    "askWho": [
      "PKI",
      "CARD"
    ],
    "refs": [
      "ISO:A.8.24",
      "53:SC-12",
      "PCI:3.6.1",
      "PCI:3.7.1",
      "PCI:3.7.4",
      "PCI:3.7.6"
    ],
    "tldr": "Keys are made in HSMs, protected by other keys, changed on schedule and never stored in plain text.",
    "question": "Are the keys for card data and payment messages made with strong randomness inside approved HSMs, stored under key-encrypting keys and never in plain text in code or config? Are they handled with split knowledge and dual control, changed at the end of their lifetime, and replaced right away if they may be compromised?",
    "actions": [
      "Read the key management process and the key list (type, owner, lifetime, version, location).",
      "Look at how data keys and key-encrypting keys are layered, and whether the key version is saved with the encrypted data.",
      "Key ceremony records should show dual control and split knowledge, and key custodians should have signed their forms.",
      "Every key event (creation, change, revocation, destruction) should be logged.",
      "Improvement: automatic key rotation with versions, and separate people for key admin and data admin."
    ],
    "evidence": [
      "Key management process",
      "Key list",
      "Key ceremony records",
      "Custodian forms"
    ],
    "justification": "Encryption just moves the problem to the key. If keys sit next to the data, the encryption is only for show. Key lifetimes limit how much data one key exposes, and dual control means no single insider can take a master key.",
    "presenter": 3,
    "ar": {
      "tldr": "تُنشأ المفاتيح داخل HSM، وتُحمى بمفاتيح أخرى، وتُغيَّر حسب الجدول، ولا تُخزَّن أبدًا كنص واضح.",
      "question": "هل تُنشأ مفاتيح بيانات البطاقات ورسائل الدفع بعشوائية قوية داخل أجهزة HSM معتمدة، وتُخزَّن تحت مفاتيح تشفير المفاتيح، ولا تُكتب أبدًا كنص واضح في الكود أو الإعدادات؟ هل تُدار بالمعرفة المجزأة والتحكم المزدوج، وتُغيَّر في نهاية عمرها، وتُستبدل فورًا إذا احتُمل اختراقها؟",
      "actions": [
        "اقرأ إجراء إدارة المفاتيح وقائمة المفاتيح (النوع، المالك، العمر، الإصدار، المكان).",
        "راجع كيف تُرتَّب مفاتيح البيانات ومفاتيح تشفير المفاتيح في طبقات، وهل يُحفظ إصدار المفتاح مع البيانات المشفرة.",
        "يجب أن تُظهر سجلات مراسم المفاتيح التحكم المزدوج والمعرفة المجزأة، ويجب أن يكون أمناء المفاتيح قد وقّعوا نماذجهم.",
        "يجب تسجيل كل حدث للمفتاح (الإنشاء، التغيير، الإلغاء، الإتلاف).",
        "تدوير آلي للمفاتيح مع إصدارات، وفصل الأشخاص بين إدارة المفاتيح وإدارة البيانات."
      ],
      "evidence": [
        "إجراء إدارة المفاتيح",
        "قائمة المفاتيح",
        "سجلات مراسم المفاتيح",
        "نماذج أمناء المفاتيح"
      ],
      "justification": "التشفير ينقل المشكلة إلى المفتاح فقط. إذا كانت المفاتيح بجانب البيانات، فالتشفير مجرد مظهر. أعمار المفاتيح تحدّ من كمية البيانات التي يكشفها مفتاح واحد، والتحكم المزدوج يعني أنه لا يستطيع أي شخص من الداخل وحده أخذ المفتاح الرئيسي."
    },
    "de": {
      "tldr": "Schlüssel werden in HSMs erzeugt, durch andere Schlüssel geschützt, planmäßig gewechselt und nie im Klartext gespeichert.",
      "question": "Werden die Schlüssel für Kartendaten und Zahlungsnachrichten mit starker Zufälligkeit in genehmigten HSMs erzeugt, unter Schlüsselverschlüsselungsschlüsseln gespeichert und nie im Klartext in Code oder Konfiguration abgelegt? Werden sie mit geteiltem Wissen und Vier-Augen-Prinzip gehandhabt, am Ende ihrer Lebensdauer gewechselt und bei möglicher Kompromittierung sofort ersetzt?",
      "actions": [
        "Lesen Sie den Prozess für das Schlüsselmanagement und die Schlüsselliste (Typ, Verantwortlicher, Lebensdauer, Version, Speicherort).",
        "Prüfen Sie, wie Datenschlüssel und Schlüsselverschlüsselungsschlüssel geschichtet sind und ob die Schlüsselversion mit den verschlüsselten Daten gespeichert wird.",
        "Protokolle der Schlüsselzeremonien sollten Vier-Augen-Prinzip und geteiltes Wissen zeigen, und Schlüsselverwahrer sollten ihre Formulare unterschrieben haben.",
        "Jedes Schlüsselereignis (Erzeugung, Wechsel, Widerruf, Vernichtung) sollte protokolliert werden.",
        "Automatische Schlüsselrotation mit Versionen und getrennte Personen für Schlüssel- und Datenverwaltung."
      ],
      "evidence": [
        "Prozess für das Schlüsselmanagement",
        "Schlüsselliste",
        "Protokolle der Schlüsselzeremonien",
        "Formulare der Schlüsselverwahrer"
      ],
      "justification": "Verschlüsselung verlagert das Problem nur auf den Schlüssel. Liegen die Schlüssel neben den Daten, ist die Verschlüsselung nur Fassade. Lebensdauern von Schlüsseln begrenzen, wie viele Daten ein Schlüssel offenlegt, und das Vier-Augen-Prinzip bedeutet, dass kein einzelner Innentäter einen Master-Schlüssel an sich nehmen kann."
    }
  },
  {
    "id": "DIT-04",
    "section": "DIT",
    "likelihood": 2,
    "impact": 5,
    "askWho": [
      "PAY",
      "APPSEC"
    ],
    "refs": [
      "ISO:A.5.14",
      "CSF:PR.DS-02",
      "53:SC-8(1)",
      "53:AU-10"
    ],
    "tldr": "Payment messages are protected from changes and replays with MACs or digital signatures.",
    "question": "Are payment and API messages between core banking, the card switch, partner banks and fintech partners protected against changes and replays (HMAC or digital signatures, with timestamps or nonces)? Do integrity checks use SHA-256 or stronger, never MD5 or SHA-1?",
    "actions": [
      "Look at request signing on the API gateway (for example HMAC-SHA-256 or signed JSON) and how old a request can be before it is refused.",
      "Ask how payment messages to partner banks are verified from end to end.",
      "Search the code and settings for MD5 or SHA-1 used in integrity checks.",
      "Signing keys should be in an HSM, and signature logs should prove who sent large transfers (non-repudiation).",
      "Improvement: mutual TLS plus message signatures for all partner APIs."
    ],
    "evidence": [
      "API security design",
      "Message checks",
      "Hash usage"
    ],
    "justification": "Encryption alone doesn't stop changes. An attacker can flip bits, reorder blocks or resend an old order that still makes sense after decryption. A MAC proves who sent the message and that it wasn't changed, and a digital signature also means the sender can't deny it later, which matters for large transfers.",
    "presenter": 3,
    "ar": {
      "tldr": "رسائل الدفع محمية من التعديل وإعادة الإرسال باستخدام رموز MAC أو التواقيع الرقمية.",
      "question": "هل رسائل الدفع ورسائل API بين الخدمات المصرفية الأساسية ومحوّل البطاقات والبنوك الشريكة وشركاء التكنولوجيا المالية محمية من التعديل وإعادة الإرسال (HMAC أو تواقيع رقمية، مع طوابع زمنية أو nonces)؟ هل تستخدم فحوصات السلامة SHA-256 أو أقوى، وليس أبدًا MD5 أو SHA-1؟",
      "actions": [
        "راجع توقيع الطلبات على بوابة API (مثل HMAC-SHA-256 أو JSON موقّع) وكم يمكن أن يكون عمر الطلب قبل رفضه.",
        "اسأل كيف يتم التحقق من رسائل الدفع إلى البنوك الشريكة من الطرف إلى الطرف.",
        "ابحث في الكود والإعدادات عن استخدام MD5 أو SHA-1 في فحوصات السلامة.",
        "يجب أن تكون مفاتيح التوقيع داخل HSM، ويجب أن تثبت سجلات التواقيع من أرسل التحويلات الكبيرة (عدم الإنكار).",
        "mutual TLS مع توقيع الرسائل لكل واجهات API الخاصة بالشركاء."
      ],
      "evidence": [
        "تصميم أمن واجهات API",
        "فحوصات الرسائل",
        "استخدام دوال التجزئة"
      ],
      "justification": "التشفير وحده لا يمنع التعديل. يستطيع المهاجم قلب البتات أو إعادة ترتيب الكتل أو إعادة إرسال أمر قديم يظل منطقيًا بعد فك التشفير. رمز MAC يثبت من أرسل الرسالة وأنها لم تُعدَّل، والتوقيع الرقمي يعني أيضًا أن المرسل لا يستطيع إنكارها لاحقًا، وهذا مهم في التحويلات الكبيرة."
    },
    "de": {
      "tldr": "Zahlungsnachrichten sind mit MACs oder digitalen Signaturen gegen Änderung und Wiedereinspielung geschützt.",
      "question": "Sind Zahlungs- und API-Nachrichten zwischen Kernbankensystem, Kartenswitch, Partnerbanken und Fintech-Partnern gegen Änderung und Wiedereinspielung geschützt (HMAC oder digitale Signaturen, mit Zeitstempeln oder Nonces)? Nutzen Integritätsprüfungen SHA-256 oder stärker, niemals MD5 oder SHA-1?",
      "actions": [
        "Prüfen Sie die Signierung von Anfragen am API-Gateway (z. B. HMAC-SHA-256 oder signiertes JSON) und wie alt eine Anfrage sein darf, bevor sie abgelehnt wird.",
        "Fragen Sie, wie Zahlungsnachrichten an Partnerbanken durchgehend (Ende-zu-Ende) geprüft werden.",
        "Durchsuchen Sie Code und Einstellungen nach MD5 oder SHA-1 in Integritätsprüfungen.",
        "Signaturschlüssel sollten in einem HSM liegen, und Signaturprotokolle sollten belegen, wer große Überweisungen gesendet hat (Nichtabstreitbarkeit).",
        "Mutual TLS plus Nachrichtensignaturen für alle Partner-APIs."
      ],
      "evidence": [
        "API-Sicherheitsdesign",
        "Nachrichtenprüfungen",
        "Nutzung von Hashfunktionen"
      ],
      "justification": "Verschlüsselung allein verhindert keine Änderungen. Ein Angreifer kann Bits umdrehen, Blöcke umsortieren oder einen alten Auftrag erneut senden, der nach der Entschlüsselung noch sinnvoll ist. Ein MAC beweist, wer die Nachricht gesendet hat und dass sie nicht verändert wurde, und eine digitale Signatur bedeutet zusätzlich, dass der Absender sie später nicht abstreiten kann, was bei großen Überweisungen wichtig ist."
    }
  },
  {
    "id": "DIT-05",
    "section": "DIT",
    "likelihood": 2,
    "impact": 4,
    "askWho": [
      "NET"
    ],
    "refs": [
      "ISO:A.8.21",
      "CSF:PR.DS-02",
      "53:AC-17(2)",
      "PCI:4.2.1"
    ],
    "tldr": "Links to branches, ATMs, the DR site and partners use IPsec ESP with strong key exchange settings.",
    "question": "Are site-to-site links (branches, ATMs, DR site, card networks, partners) protected by IPsec with ESP, IKEv2, certificates or a strong pre-shared key, anti-replay and modern algorithms?",
    "actions": [
      "Look at the VPN gateway settings: ESP, IKEv2, perfect forward secrecy, anti-replay, and algorithms like AES-GCM and SHA-256 or higher.",
      "IKEv1 aggressive mode must be off, because it leaks a hash of the pre-shared key that can be cracked.",
      "Every ATM and branch link should be encrypted, backup links included.",
      "Improvement: certificate login for all tunnels using the bank's own CA."
    ],
    "evidence": [
      "VPN gateway settings",
      "Link list"
    ],
    "justification": "AH alone checks integrity but doesn't hide the data, and weak key exchange modes leak secrets that can be cracked offline. ATMs on public links are classic man-in-the-middle targets.",
    "presenter": 3,
    "ar": {
      "tldr": "روابط الفروع وأجهزة الصراف الآلي وموقع التعافي من الكوارث والشركاء تستخدم IPsec ESP بإعدادات قوية لتبادل المفاتيح.",
      "question": "هل الروابط بين المواقع (الفروع، أجهزة الصراف الآلي، موقع التعافي من الكوارث، شبكات البطاقات، الشركاء) محمية بـ IPsec مع ESP وIKEv2 وشهادات أو مفتاح مشترك مسبقًا قوي، مع منع إعادة الإرسال وخوارزميات حديثة؟",
      "actions": [
        "راجع إعدادات بوابة VPN: ESP، IKEv2، السرية التامة للأمام (PFS)، منع إعادة الإرسال، وخوارزميات مثل AES-GCM وSHA-256 أو أعلى.",
        "يجب إيقاف الوضع العدواني (aggressive mode) في IKEv1، لأنه يكشف تجزئة للمفتاح المشترك مسبقًا يمكن كسرها.",
        "يجب تشفير كل رابط لأجهزة الصراف الآلي والفروع، بما في ذلك الروابط الاحتياطية.",
        "تسجيل دخول بالشهادات لكل الأنفاق باستخدام جهة الإصدار الخاصة بالبنك."
      ],
      "evidence": [
        "إعدادات بوابة VPN",
        "قائمة الروابط"
      ],
      "justification": "بروتوكول AH وحده يتحقق من السلامة لكنه لا يُخفي البيانات، وأوضاع تبادل المفاتيح الضعيفة تكشف أسرارًا يمكن كسرها دون اتصال. أجهزة الصراف الآلي على الروابط العامة أهداف كلاسيكية لهجمات الرجل في المنتصف."
    },
    "de": {
      "tldr": "Verbindungen zu Filialen, Geldautomaten, dem Notfall-Standort und Partnern nutzen IPsec ESP mit starken Schlüsselaustausch-Einstellungen.",
      "question": "Sind Standortverbindungen (Filialen, Geldautomaten, Notfall-Standort, Kartennetze, Partner) durch IPsec mit ESP, IKEv2, Zertifikaten oder einem starken Pre-Shared Key, Schutz gegen Wiedereinspielung und modernen Algorithmen geschützt?",
      "actions": [
        "Prüfen Sie die Einstellungen des VPN-Gateways: ESP, IKEv2, Perfect Forward Secrecy, Anti-Replay und Algorithmen wie AES-GCM und SHA-256 oder höher.",
        "Der IKEv1 Aggressive Mode muss abgeschaltet sein, weil er einen Hash des Pre-Shared Keys preisgibt, der geknackt werden kann.",
        "Jede Verbindung zu Geldautomaten und Filialen sollte verschlüsselt sein, auch Backup-Leitungen.",
        "Zertifikatsbasierte Anmeldung für alle Tunnel über die bankeigene CA."
      ],
      "evidence": [
        "Einstellungen des VPN-Gateways",
        "Verbindungsliste"
      ],
      "justification": "AH allein prüft die Integrität, verbirgt die Daten aber nicht, und schwache Schlüsselaustausch-Modi geben Geheimnisse preis, die offline geknackt werden können. Geldautomaten an öffentlichen Leitungen sind klassische Ziele für Man-in-the-Middle-Angriffe."
    }
  },
  {
    "id": "DIU-01",
    "section": "DIU",
    "likelihood": 4,
    "impact": 4,
    "askWho": [
      "SOC",
      "MSSP"
    ],
    "refs": [
      "ISO:A.8.15",
      "ISO:A.8.17",
      "53:AU-9",
      "PCI:10.4.1",
      "PCI:10.5.1",
      "PCI:10.6.1"
    ],
    "tldr": "Security logs go to a SIEM, are reviewed daily, can't be changed, use synced time and are kept 12 months.",
    "question": "Are audit logs on for all card environment and critical systems, and sent to a central SIEM almost in real time? Are they reviewed at least daily with automatic rules, protected from changes, synced to a trusted time source, and kept 12 months with the last 3 months ready to search?",
    "actions": [
      "Compare the SIEM log sources with the asset list and list every critical system that sends nothing.",
      "Try to pull a log from 11 months ago.",
      "Find out how logs are protected (write-once storage or hash chains) and who can delete them.",
      "All critical systems should take their time from approved time sources.",
      "Follow 3 alerts from review to closure, and make sure an alert fires when a log source goes quiet."
    ],
    "evidence": [
      "SIEM source list",
      "Retention policy",
      "Daily review records",
      "Time sync settings"
    ],
    "justification": "Without logs there is no detection and no investigation. Attackers delete logs to hide, so logs must be protected, and synced clocks let events from different systems line up into one timeline.",
    "presenter": 3,
    "ar": {
      "tldr": "تذهب السجلات الأمنية إلى نظام SIEM، وتُراجَع يوميًا، ولا يمكن تعديلها، وتستخدم توقيتًا متزامنًا، وتُحفظ 12 شهرًا.",
      "question": "هل سجلات التدقيق مفعّلة لكل أنظمة بيئة البطاقات والأنظمة الحرجة، وتُرسل إلى نظام SIEM مركزي في وقت شبه فعلي؟ هل تُراجَع يوميًا على الأقل بقواعد آلية، ومحمية من التعديل، ومتزامنة مع مصدر وقت موثوق، وتُحفظ 12 شهرًا مع جاهزية آخر 3 أشهر للبحث؟",
      "actions": [
        "قارن مصادر السجلات في SIEM بقائمة الأصول واكتب كل نظام حرج لا يرسل شيئًا.",
        "حاول استخراج سجل من قبل 11 شهرًا.",
        "اعرف كيف تُحمى السجلات (تخزين للكتابة مرة واحدة أو سلاسل تجزئة) ومن يستطيع حذفها.",
        "يجب أن تأخذ كل الأنظمة الحرجة الوقت من مصادر وقت معتمدة.",
        "تتبّع 3 تنبيهات من المراجعة حتى الإغلاق، وتأكد من صدور تنبيه عندما يتوقف مصدر سجلات عن الإرسال."
      ],
      "evidence": [
        "قائمة مصادر SIEM",
        "سياسة الاحتفاظ",
        "سجلات المراجعة اليومية",
        "إعدادات مزامنة الوقت"
      ],
      "justification": "بدون سجلات لا يوجد اكتشاف ولا تحقيق. يحذف المهاجمون السجلات للاختباء، لذا يجب حماية السجلات، والساعات المتزامنة تسمح بترتيب أحداث الأنظمة المختلفة في خط زمني واحد."
    },
    "de": {
      "tldr": "Sicherheitsprotokolle gehen an ein SIEM, werden täglich geprüft, sind unveränderbar, nutzen synchronisierte Zeit und werden 12 Monate aufbewahrt.",
      "question": "Sind Audit-Logs für alle Systeme der Kartenumgebung und kritischen Systeme aktiv und werden nahezu in Echtzeit an ein zentrales SIEM gesendet? Werden sie mindestens täglich mit automatischen Regeln geprüft, gegen Änderungen geschützt, mit einer vertrauenswürdigen Zeitquelle synchronisiert und 12 Monate aufbewahrt, wobei die letzten 3 Monate sofort durchsuchbar sind?",
      "actions": [
        "Vergleichen Sie die Logquellen im SIEM mit der Asset-Liste und listen Sie jedes kritische System auf, das nichts sendet.",
        "Versuchen Sie, ein Log von vor 11 Monaten abzurufen.",
        "Finden Sie heraus, wie Logs geschützt sind (Write-Once-Speicher oder Hash-Ketten) und wer sie löschen kann.",
        "Alle kritischen Systeme sollten ihre Zeit von genehmigten Zeitquellen beziehen.",
        "Verfolgen Sie 3 Alarme von der Prüfung bis zum Abschluss und stellen Sie sicher, dass ein Alarm ausgelöst wird, wenn eine Logquelle verstummt."
      ],
      "evidence": [
        "Liste der SIEM-Quellen",
        "Aufbewahrungsrichtlinie",
        "Protokolle der täglichen Prüfung",
        "Einstellungen der Zeitsynchronisierung"
      ],
      "justification": "Ohne Logs gibt es weder Erkennung noch Untersuchung. Angreifer löschen Logs, um sich zu verstecken, deshalb müssen Logs geschützt sein, und synchronisierte Uhren ermöglichen, Ereignisse verschiedener Systeme zu einer gemeinsamen Zeitleiste zusammenzufügen."
    }
  },
  {
    "id": "DIU-02",
    "section": "DIU",
    "likelihood": 3,
    "impact": 5,
    "askWho": [
      "ITOPS",
      "APPSEC",
      "SOC"
    ],
    "refs": [
      "ISO:A.8.18",
      "CSF:PR.DS-10",
      "53:SI-16",
      "53:SC-39"
    ],
    "tldr": "Secrets in memory are protected from memory dumps, malware and debugging tools.",
    "question": "On servers that handle card data and keys, who can make memory or crash dumps and run debuggers? Are dump, page and swap files encrypted? Do apps clear secrets from memory after use, and does EDR alert when someone tries to steal passwords from memory?",
    "actions": [
      "Look at the group policies and rights for debugging and making dumps.",
      "Crash dump settings should be locked down and page and swap files encrypted.",
      "Read some of the code to see if keys, PINs and tokens are cleared from memory right after use.",
      "Ask the approved red team to run a harmless fake password dump and see if EDR catches and blocks it.",
      "Improvement: turn on the operating system's credential protection and process isolation on card servers."
    ],
    "evidence": [
      "Debug rights",
      "Dump settings",
      "EDR test result"
    ],
    "justification": "Data has to be decrypted to be used, so memory holds keys, PINs and session tokens in plain text. Dumping memory to steal passwords is a normal step in bank attacks.",
    "presenter": 4,
    "ar": {
      "tldr": "الأسرار الموجودة في الذاكرة محمية من تفريغ الذاكرة والبرمجيات الخبيثة وأدوات التصحيح.",
      "question": "على الخوادم التي تعالج بيانات البطاقات والمفاتيح، من يستطيع إنشاء تفريغ للذاكرة أو للأعطال وتشغيل أدوات التصحيح؟ هل ملفات التفريغ وملفات الصفحات والتبديل مشفرة؟ هل تمسح التطبيقات الأسرار من الذاكرة بعد استخدامها، وهل تنبّه أداة EDR عندما يحاول أحد سرقة كلمات المرور من الذاكرة؟",
      "actions": [
        "راجع سياسات المجموعة (group policies) والصلاحيات الخاصة بالتصحيح وإنشاء ملفات التفريغ.",
        "يجب تقييد إعدادات تفريغ الأعطال وتشفير ملفات الصفحات والتبديل.",
        "اقرأ جزءًا من الكود لترى هل تُمسح المفاتيح وأرقام PIN والرموز من الذاكرة مباشرة بعد الاستخدام.",
        "اطلب من الفريق الأحمر المعتمد تنفيذ محاكاة غير ضارة لتفريغ كلمات المرور، وانظر هل تكتشفها أداة EDR وتمنعها.",
        "تفعيل حماية بيانات الاعتماد وعزل العمليات في نظام التشغيل على خوادم البطاقات."
      ],
      "evidence": [
        "صلاحيات التصحيح",
        "إعدادات التفريغ",
        "نتيجة اختبار EDR"
      ],
      "justification": "يجب فك تشفير البيانات لاستخدامها، لذلك تحتوي الذاكرة على المفاتيح وأرقام PIN ورموز الجلسات كنص واضح. تفريغ الذاكرة لسرقة كلمات المرور خطوة معتادة في الهجمات على البنوك."
    },
    "de": {
      "tldr": "Geheimnisse im Arbeitsspeicher sind vor Speicherabbildern, Schadsoftware und Debugging-Werkzeugen geschützt.",
      "question": "Wer kann auf Servern, die Kartendaten und Schlüssel verarbeiten, Speicher- oder Absturzabbilder erstellen und Debugger ausführen? Sind Dump-, Auslagerungs- und Swap-Dateien verschlüsselt? Löschen Anwendungen Geheimnisse nach der Nutzung aus dem Speicher, und meldet das EDR, wenn jemand versucht, Passwörter aus dem Speicher zu stehlen?",
      "actions": [
        "Prüfen Sie die Gruppenrichtlinien und Rechte für Debugging und das Erstellen von Dumps.",
        "Einstellungen für Absturzabbilder sollten gesperrt und Auslagerungs- und Swap-Dateien verschlüsselt sein.",
        "Lesen Sie einen Teil des Codes, um zu sehen, ob Schlüssel, PINs und Tokens direkt nach der Nutzung aus dem Speicher gelöscht werden.",
        "Bitten Sie das genehmigte Red Team, einen harmlosen simulierten Passwort-Dump auszuführen, und prüfen Sie, ob das EDR ihn erkennt und blockiert.",
        "Den Schutz von Anmeldedaten und die Prozessisolierung des Betriebssystems auf Kartenservern aktivieren."
      ],
      "evidence": [
        "Debug-Rechte",
        "Dump-Einstellungen",
        "Ergebnis des EDR-Tests"
      ],
      "justification": "Daten müssen zur Nutzung entschlüsselt werden, daher enthält der Speicher Schlüssel, PINs und Sitzungstokens im Klartext. Das Auslesen des Speichers zum Stehlen von Passwörtern ist ein üblicher Schritt bei Angriffen auf Banken."
    }
  },
  {
    "id": "DIU-03",
    "section": "DIU",
    "likelihood": 2,
    "impact": 3,
    "askWho": [
      "CLOUD",
      "DATA"
    ],
    "refs": [
      "ISO:A.8.27",
      "CSF:PR.DS-10",
      "53:SC-4"
    ],
    "tldr": "Very sensitive processing on shared or cloud servers runs in hardware-protected, memory-encrypted environments.",
    "question": "For systems that use decrypted customer or card data on shared or cloud servers (fraud scoring, analytics), do you use memory encryption or trusted execution environments with attestation? Are your encryption libraries constant-time?",
    "actions": [
      "Find the systems that handle decrypted sensitive data on shared servers, and ask if they run in confidential VMs or enclaves that are verified before getting any secrets.",
      "Only trusted encryption libraries should be used, with constant-time code and no home-made crypto.",
      "Improvement: try confidential computing for the AI fraud detection model."
    ],
    "evidence": [
      "System list",
      "Cloud design"
    ],
    "justification": "In the cloud, a hacked hypervisor or a dishonest admin could read a VM's memory. Hardware-protected environments move the trust to the processor itself. This is a long-term investment, not an urgent fix.",
    "presenter": 4,
    "ar": {
      "tldr": "المعالجة شديدة الحساسية على الخوادم المشتركة أو السحابية تعمل في بيئات محمية بالعتاد ومشفرة الذاكرة.",
      "question": "للأنظمة التي تستخدم بيانات عملاء أو بطاقات مفكوكة التشفير على خوادم مشتركة أو سحابية (تقييم الاحتيال، التحليلات)، هل تستخدمون تشفير الذاكرة أو بيئات التنفيذ الموثوقة مع إثبات (attestation)؟ هل مكتبات التشفير لديكم تعمل في زمن ثابت (constant-time)؟",
      "actions": [
        "حدد الأنظمة التي تعالج بيانات حساسة مفكوكة التشفير على خوادم مشتركة، واسأل هل تعمل في أجهزة افتراضية سرية أو enclaves يتم التحقق منها قبل حصولها على أي أسرار.",
        "يجب استخدام مكتبات تشفير موثوقة فقط، بكود يعمل في زمن ثابت ودون تشفير مصنوع داخليًا.",
        "تجربة الحوسبة السرية (confidential computing) لنموذج الذكاء الاصطناعي لاكتشاف الاحتيال."
      ],
      "evidence": [
        "قائمة الأنظمة",
        "تصميم السحابة"
      ],
      "justification": "في السحابة، قد يقرأ مشرف افتراضي (hypervisor) مخترق أو مسؤول غير أمين ذاكرة الجهاز الافتراضي. البيئات المحمية بالعتاد تنقل الثقة إلى المعالج نفسه. هذا استثمار طويل المدى وليس إصلاحًا عاجلًا."
    },
    "de": {
      "tldr": "Sehr sensible Verarbeitung auf gemeinsam genutzten oder Cloud-Servern läuft in hardwaregeschützten Umgebungen mit verschlüsseltem Speicher.",
      "question": "Nutzen Sie für Systeme, die entschlüsselte Kunden- oder Kartendaten auf gemeinsam genutzten oder Cloud-Servern verarbeiten (Betrugsbewertung, Analysen), Speicherverschlüsselung oder vertrauenswürdige Ausführungsumgebungen mit Attestierung? Arbeiten Ihre Kryptobibliotheken in konstanter Zeit?",
      "actions": [
        "Ermitteln Sie die Systeme, die entschlüsselte sensible Daten auf gemeinsam genutzten Servern verarbeiten, und fragen Sie, ob sie in vertraulichen VMs oder Enklaven laufen, die vor Erhalt von Geheimnissen verifiziert werden.",
        "Es sollten nur vertrauenswürdige Kryptobibliotheken mit Code in konstanter Zeit und ohne selbst entwickelte Kryptografie verwendet werden.",
        "Confidential Computing für das KI-Modell zur Betrugserkennung erproben."
      ],
      "evidence": [
        "Systemliste",
        "Cloud-Design"
      ],
      "justification": "In der Cloud könnte ein gehackter Hypervisor oder ein unehrlicher Admin den Speicher einer VM lesen. Hardwaregeschützte Umgebungen verlagern das Vertrauen auf den Prozessor selbst. Das ist eine langfristige Investition, keine dringende Behebung."
    }
  },
  {
    "id": "DIU-04",
    "section": "DIU",
    "likelihood": 3,
    "impact": 4,
    "askWho": [
      "DIGI",
      "APPSEC"
    ],
    "refs": [
      "ISO:A.8.26",
      "53:SI-7",
      "PCI:6.4.3",
      "PCI:11.6.1"
    ],
    "tldr": "Scripts on customer login and payment pages are approved, checked for changes and watched for tampering.",
    "question": "For the online banking login and card payment pages, do you keep a list of every script with a written reason? Do you use Content Security Policy and Subresource Integrity, and a tool that alerts on changes to page scripts and security headers?",
    "actions": [
      "List all scripts on the payment and login pages, including third-party tags, and match each one to a reason.",
      "Look at the CSP and Subresource Integrity headers on those pages.",
      "Ask how often the tamper detection tool runs, and test that its alert reaches the SOC.",
      "Improvement: real-time monitoring of page changes in the browser."
    ],
    "evidence": [
      "Script list",
      "Header scan",
      "Tamper alerts"
    ],
    "justification": "E-skimming steals card data right from the customer's browser before it is encrypted, so it skips every control on the server side.",
    "presenter": 4,
    "ar": {
      "tldr": "النصوص البرمجية (scripts) على صفحات تسجيل دخول العملاء والدفع معتمدة، ويُتحقق من تغيّرها، وتُراقَب ضد العبث.",
      "question": "لصفحات تسجيل الدخول في الخدمات المصرفية عبر الإنترنت ودفع البطاقات، هل تحتفظون بقائمة لكل نص برمجي مع سبب مكتوب؟ هل تستخدمون Content Security Policy وSubresource Integrity، وأداة تنبّه عند تغيّر نصوص الصفحة وترويسات الأمان؟",
      "actions": [
        "اكتب كل النصوص البرمجية على صفحات الدفع وتسجيل الدخول، بما فيها وسوم الأطراف الخارجية، وطابق كلًا منها مع سبب.",
        "راجع ترويسات CSP وSubresource Integrity على تلك الصفحات.",
        "اسأل كم مرة تعمل أداة اكتشاف العبث، واختبر أن تنبيهها يصل إلى مركز العمليات الأمنية (SOC).",
        "مراقبة تغييرات الصفحة في المتصفح في الوقت الفعلي."
      ],
      "evidence": [
        "قائمة النصوص البرمجية",
        "فحص الترويسات",
        "تنبيهات العبث"
      ],
      "justification": "السرقة الإلكترونية لبيانات البطاقات (e-skimming) تسرق البيانات مباشرة من متصفح العميل قبل تشفيرها، لذلك تتجاوز كل الضوابط على جانب الخادم."
    },
    "de": {
      "tldr": "Skripte auf den Login- und Zahlungsseiten für Kunden sind genehmigt, werden auf Änderungen geprüft und auf Manipulation überwacht.",
      "question": "Führen Sie für die Online-Banking-Login- und Kartenzahlungsseiten eine Liste aller Skripte mit schriftlicher Begründung? Nutzen Sie Content Security Policy und Subresource Integrity sowie ein Werkzeug, das bei Änderungen an Seitenskripten und Sicherheits-Headern alarmiert?",
      "actions": [
        "Listen Sie alle Skripte auf den Zahlungs- und Login-Seiten auf, einschließlich Tags von Drittanbietern, und ordnen Sie jedem eine Begründung zu.",
        "Prüfen Sie die CSP- und Subresource-Integrity-Header auf diesen Seiten.",
        "Fragen Sie, wie oft das Werkzeug zur Manipulationserkennung läuft, und testen Sie, ob sein Alarm beim SOC ankommt.",
        "Echtzeit-Überwachung von Seitenänderungen im Browser."
      ],
      "evidence": [
        "Skriptliste",
        "Header-Scan",
        "Manipulationsalarme"
      ],
      "justification": "E-Skimming stiehlt Kartendaten direkt aus dem Browser des Kunden, bevor sie verschlüsselt werden, und umgeht damit jede Kontrolle auf der Serverseite."
    }
  },
  {
    "id": "IRC-01",
    "section": "IRC",
    "likelihood": 3,
    "impact": 5,
    "askWho": [
      "CISO",
      "SOC",
      "LEGAL"
    ],
    "refs": [
      "ISO:A.5.24",
      "CSF:RS.MA-01",
      "53:IR-8",
      "PCI:12.10.1",
      "PCI:12.10.2",
      "PCI:12.10.3"
    ],
    "tldr": "A tested incident response plan with named 24/7 responders covers everything from detection to recovery and lessons learned.",
    "question": "Do you have an incident response plan with clear roles, 24/7 on-call people, and steps to escalate and inform regulators, card brands, customers and police? Is it tested at least every 12 months, and does it have playbooks for ransomware, card data breaches and DDoS?",
    "actions": [
      "Read the plan and playbooks: preparation, detection, containment, removal, recovery and review after the incident.",
      "Ask for the last tabletop or drill report and see if its lessons were applied.",
      "The 24/7 on-call list and contacts should be current, including outside forensics and lawyers.",
      "Deadlines for telling the central bank, card brands and the data protection authority should be written down.",
      "Improvement: automatic playbooks that isolate a device, disable an account and block an IP in one step."
    ],
    "evidence": [
      "Incident response plan",
      "Playbooks",
      "Last drill report",
      "On-call list"
    ],
    "justification": "How much a breach hurts depends on how fast you respond. A plan that was never tested fails under pressure, and reporting late can add fines on top of the original loss.",
    "presenter": 4,
    "ar": {
      "tldr": "خطة مُختبرة للاستجابة للحوادث مع مستجيبين معروفين بالاسم على مدار الساعة تغطي كل شيء من الاكتشاف حتى التعافي والدروس المستفادة.",
      "question": "هل لديكم خطة استجابة للحوادث بأدوار واضحة، وأشخاص مناوبين 24/7، وخطوات للتصعيد وإبلاغ الجهات الرقابية وشبكات البطاقات والعملاء والشرطة؟ هل تُختبر كل 12 شهرًا على الأقل، وهل تحتوي على أدلة إجرائية (playbooks) لبرامج الفدية واختراق بيانات البطاقات وهجمات DDoS؟",
      "actions": [
        "اقرأ الخطة والأدلة الإجرائية: الاستعداد، الاكتشاف، الاحتواء، الإزالة، التعافي، والمراجعة بعد الحادث.",
        "اطلب تقرير آخر تمرين نظري (tabletop) أو عملي، وانظر هل طُبّقت دروسه.",
        "يجب أن تكون قائمة المناوبة 24/7 وجهات الاتصال محدّثة، بما فيها خبراء التحليل الجنائي والمحامون من الخارج.",
        "يجب كتابة المهل الزمنية لإبلاغ البنك المركزي وشبكات البطاقات وهيئة حماية البيانات.",
        "أدلة إجرائية آلية تعزل الجهاز وتعطّل الحساب وتحظر عنوان IP بخطوة واحدة."
      ],
      "evidence": [
        "خطة الاستجابة للحوادث",
        "الأدلة الإجرائية",
        "تقرير آخر تمرين",
        "قائمة المناوبة"
      ],
      "justification": "حجم ضرر الاختراق يعتمد على سرعة الاستجابة. الخطة التي لم تُختبر أبدًا تفشل تحت الضغط، والإبلاغ المتأخر قد يضيف غرامات فوق الخسارة الأصلية."
    },
    "de": {
      "tldr": "Ein getesteter Incident-Response-Plan mit namentlich benannten 24/7-Einsatzkräften deckt alles von der Erkennung bis zur Wiederherstellung und den Lehren daraus ab.",
      "question": "Haben Sie einen Incident-Response-Plan mit klaren Rollen, 24/7-Bereitschaft und Schritten zur Eskalation und zur Information von Aufsichtsbehörden, Kartenorganisationen, Kunden und Polizei? Wird er mindestens alle 12 Monate getestet, und enthält er Playbooks für Ransomware, Kartendatenlecks und DDoS?",
      "actions": [
        "Lesen Sie den Plan und die Playbooks: Vorbereitung, Erkennung, Eindämmung, Beseitigung, Wiederherstellung und Nachbetrachtung.",
        "Fordern Sie den Bericht der letzten Planspiel- oder Notfallübung an und prüfen Sie, ob deren Lehren umgesetzt wurden.",
        "Die 24/7-Bereitschaftsliste und die Kontakte sollten aktuell sein, einschließlich externer Forensiker und Anwälte.",
        "Fristen für die Meldung an Zentralbank, Kartenorganisationen und Datenschutzbehörde sollten schriftlich festgelegt sein.",
        "Automatische Playbooks, die ein Gerät isolieren, ein Konto sperren und eine IP mit einem Schritt blockieren."
      ],
      "evidence": [
        "Incident-Response-Plan",
        "Playbooks",
        "Bericht der letzten Übung",
        "Bereitschaftsliste"
      ],
      "justification": "Wie sehr ein Angriff schadet, hängt davon ab, wie schnell man reagiert. Ein nie getesteter Plan versagt unter Druck, und verspätete Meldungen können zusätzlich zum ursprünglichen Schaden Bußgelder bringen."
    }
  },
  {
    "id": "IRC-02",
    "section": "IRC",
    "likelihood": 4,
    "impact": 5,
    "askWho": [
      "ITOPS",
      "BCM"
    ],
    "refs": [
      "ISO:A.8.13",
      "CSF:RC.RP-03",
      "53:CP-9",
      "53:CP-9(1)",
      "PCI:9.4.1.1"
    ],
    "tldr": "Critical data has encrypted backups that can't be changed or are offline, and they are checked and test-restored.",
    "question": "Are backups of core banking, card and directory systems kept in at least one copy that can't be changed or is offline? Are they encrypted, separate from production logins, checked before restore, and test-restored against the recovery targets at least twice a year?",
    "actions": [
      "Read the backup policy: several copies, at least one off-site and one that can't be changed or is offline.",
      "Compare the last restore test with the recovery time and recovery point targets.",
      "Backup admin accounts should be separate from domain admins and use MFA.",
      "Ask if backups are hash-checked and scanned for malware before being restored.",
      "Improvement: scheduled automatic restore tests with results sent to the CISO."
    ],
    "evidence": [
      "Backup policy",
      "Restore test reports",
      "Locked storage settings"
    ],
    "justification": "Ransomware groups attack backups first so the victim has to pay. Restoring a damaged or infected backup just infects the bank again, so backups must be checked before a restore.",
    "presenter": 4,
    "ar": {
      "tldr": "للبيانات الحرجة نسخ احتياطية مشفرة غير قابلة للتعديل أو غير متصلة، ويتم التحقق منها واختبار استعادتها.",
      "question": "هل تُحفظ النسخ الاحتياطية لأنظمة الخدمات المصرفية الأساسية والبطاقات والدليل في نسخة واحدة على الأقل غير قابلة للتعديل أو غير متصلة؟ هل هي مشفرة، ومنفصلة عن حسابات الدخول في بيئة الإنتاج، ويُتحقق منها قبل الاستعادة، ويُختبر استرجاعها مقابل أهداف التعافي مرتين في السنة على الأقل؟",
      "actions": [
        "اقرأ سياسة النسخ الاحتياطي: عدة نسخ، واحدة على الأقل خارج الموقع وواحدة غير قابلة للتعديل أو غير متصلة.",
        "قارن آخر اختبار استعادة بأهداف زمن التعافي (RTO) ونقطة التعافي (RPO).",
        "يجب أن تكون حسابات مسؤولي النسخ الاحتياطي منفصلة عن مسؤولي النطاق وأن تستخدم MFA.",
        "اسأل هل يتم فحص النسخ الاحتياطية بالتجزئة وفحصها من البرمجيات الخبيثة قبل استعادتها.",
        "اختبارات استعادة آلية مجدولة تُرسل نتائجها إلى مدير أمن المعلومات (CISO)."
      ],
      "evidence": [
        "سياسة النسخ الاحتياطي",
        "تقارير اختبار الاستعادة",
        "إعدادات التخزين المقفل"
      ],
      "justification": "عصابات برامج الفدية تهاجم النسخ الاحتياطية أولًا حتى تضطر الضحية للدفع. استعادة نسخة تالفة أو مصابة تعيد إصابة البنك فقط، لذلك يجب فحص النسخ قبل الاستعادة."
    },
    "de": {
      "tldr": "Kritische Daten haben verschlüsselte Backups, die unveränderbar oder offline sind, geprüft und probeweise wiederhergestellt werden.",
      "question": "Werden Backups von Kernbanken-, Karten- und Verzeichnissystemen in mindestens einer unveränderbaren oder Offline-Kopie aufbewahrt? Sind sie verschlüsselt, von Produktionsanmeldungen getrennt, werden vor der Wiederherstellung geprüft und mindestens zweimal jährlich gegen die Wiederherstellungsziele probeweise wiederhergestellt?",
      "actions": [
        "Lesen Sie die Backup-Richtlinie: mehrere Kopien, mindestens eine außer Haus und eine unveränderbar oder offline.",
        "Vergleichen Sie den letzten Wiederherstellungstest mit den Zielen für Wiederherstellungszeit (RTO) und Wiederherstellungspunkt (RPO).",
        "Backup-Admin-Konten sollten von Domain-Admins getrennt sein und MFA nutzen.",
        "Fragen Sie, ob Backups vor der Wiederherstellung per Hash geprüft und auf Schadsoftware gescannt werden.",
        "Geplante automatische Wiederherstellungstests, deren Ergebnisse an den CISO gehen."
      ],
      "evidence": [
        "Backup-Richtlinie",
        "Berichte zu Wiederherstellungstests",
        "Einstellungen des gesperrten Speichers"
      ],
      "justification": "Ransomware-Gruppen greifen zuerst die Backups an, damit das Opfer zahlen muss. Die Wiederherstellung eines beschädigten oder infizierten Backups infiziert die Bank nur erneut, deshalb müssen Backups vor der Wiederherstellung geprüft werden."
    }
  },
  {
    "id": "IRC-03",
    "section": "IRC",
    "likelihood": 2,
    "impact": 5,
    "askWho": [
      "BCM",
      "ITOPS"
    ],
    "refs": [
      "ISO:A.5.30",
      "CSF:RC.RP-01",
      "53:CP-4",
      "53:CP-7"
    ],
    "tldr": "Critical banking services have set recovery targets, a separate DR site and a tested failover.",
    "question": "Have you done a business impact analysis with recovery time and recovery point targets for payments, card approvals and digital channels? When did you last fully switch to the DR site within those targets, with security still working?",
    "actions": [
      "Read the business impact analysis and the continuity and disaster recovery plans.",
      "Look at the scope, results and open issues of the last DR test.",
      "The DR site needs the same security as production (firewalls, logging, MFA, HSMs), and single points of failure like HSMs, links and key servers need backups.",
      "Improvement: controlled failure tests during quiet hours."
    ],
    "evidence": [
      "Business impact analysis",
      "Continuity and DR plans",
      "Last DR test report"
    ],
    "justification": "99.999% uptime allows only about 5 minutes of downtime a year. If recovery was never tested, or the DR site is weaker than production, an outage turns into a security incident.",
    "presenter": 4,
    "ar": {
      "tldr": "للخدمات المصرفية الحرجة أهداف تعافٍ محددة، وموقع منفصل للتعافي من الكوارث، وتحويل مُختبر إليه.",
      "question": "هل أجريتم تحليلًا لأثر الأعمال (BIA) مع أهداف لزمن التعافي ونقطة التعافي للمدفوعات والموافقة على البطاقات والقنوات الرقمية؟ متى انتقلتم آخر مرة بالكامل إلى موقع التعافي من الكوارث ضمن تلك الأهداف، مع استمرار عمل الضوابط الأمنية؟",
      "actions": [
        "اقرأ تحليل أثر الأعمال وخطط استمرارية الأعمال والتعافي من الكوارث.",
        "راجع نطاق آخر اختبار للتعافي من الكوارث ونتائجه ومشكلاته المفتوحة.",
        "يحتاج موقع التعافي إلى نفس الأمان الموجود في الإنتاج (جدران حماية، سجلات، MFA، HSM)، وتحتاج نقاط الفشل الفردية مثل HSM والروابط وخوادم المفاتيح إلى بدائل احتياطية.",
        "اختبارات أعطال مُتحكَّم بها في ساعات الهدوء."
      ],
      "evidence": [
        "تحليل أثر الأعمال",
        "خطط الاستمرارية والتعافي",
        "تقرير آخر اختبار تعافٍ"
      ],
      "justification": "إتاحة بنسبة 99.999% تسمح بحوالي 5 دقائق فقط من التوقف في السنة. إذا لم يُختبر التعافي أبدًا، أو كان موقع التعافي أضعف من الإنتاج، يتحول التوقف إلى حادث أمني."
    },
    "de": {
      "tldr": "Kritische Bankdienste haben festgelegte Wiederherstellungsziele, einen getrennten Notfall-Standort und eine getestete Umschaltung.",
      "question": "Haben Sie eine Business-Impact-Analyse mit Zielen für Wiederherstellungszeit und Wiederherstellungspunkt für Zahlungen, Kartenfreigaben und digitale Kanäle durchgeführt? Wann sind Sie zuletzt vollständig auf den Notfall-Standort innerhalb dieser Ziele umgeschaltet, mit weiterhin funktionierender Sicherheit?",
      "actions": [
        "Lesen Sie die Business-Impact-Analyse sowie die Notfall- und Wiederherstellungspläne.",
        "Prüfen Sie Umfang, Ergebnisse und offene Punkte des letzten Notfalltests.",
        "Der Notfall-Standort braucht dieselbe Sicherheit wie die Produktion (Firewalls, Protokollierung, MFA, HSMs), und Single Points of Failure wie HSMs, Leitungen und Schlüsselserver brauchen Redundanz.",
        "Kontrollierte Ausfalltests in ruhigen Zeiten."
      ],
      "evidence": [
        "Business-Impact-Analyse",
        "Notfall- und Wiederherstellungspläne",
        "Bericht des letzten Notfalltests"
      ],
      "justification": "99,999 % Verfügbarkeit erlauben nur etwa 5 Minuten Ausfall pro Jahr. Wurde die Wiederherstellung nie getestet oder ist der Notfall-Standort schwächer als die Produktion, wird ein Ausfall zu einem Sicherheitsvorfall."
    }
  },
  {
    "id": "IRC-04",
    "section": "IRC",
    "likelihood": 2,
    "impact": 3,
    "askWho": [
      "SOC",
      "LEGAL"
    ],
    "refs": [
      "ISO:A.5.28",
      "CSF:RS.AN-03",
      "53:IR-4",
      "PCI:12.10.6"
    ],
    "tldr": "Alerts are sorted by a severity scale, and evidence is collected with chain of custody to find the root cause.",
    "question": "Is there a written severity scale for sorting incidents? Are forensic images and logs collected with chain of custody? Is a root cause analysis done after every major incident and used to improve controls?",
    "actions": [
      "Look at the severity scale (for example P1 to P4 by data type and size of impact).",
      "Pick 3 past incidents and read the timeline, the root cause analysis and whether the lessons learned actions were closed.",
      "Ask about the forensic toolkit and the contract with an outside forensics company, and make sure memory is captured first.",
      "Improvement: show average time to detect and to respond on the CISO dashboard."
    ],
    "evidence": [
      "Severity scale",
      "Incident reports",
      "Forensics contract"
    ],
    "justification": "Without root cause analysis the same weakness gets used again. Evidence collected without chain of custody can't be used in court or for insurance claims.",
    "presenter": 4,
    "ar": {
      "tldr": "تُصنَّف التنبيهات وفق مقياس خطورة، وتُجمع الأدلة مع سلسلة حفظ (chain of custody) لإيجاد السبب الجذري.",
      "question": "هل يوجد مقياس خطورة مكتوب لتصنيف الحوادث؟ هل تُجمع النسخ الجنائية والسجلات مع سلسلة حفظ؟ هل يُجرى تحليل للسبب الجذري بعد كل حادث كبير ويُستخدم لتحسين الضوابط؟",
      "actions": [
        "راجع مقياس الخطورة (مثلًا P1 إلى P4 حسب نوع البيانات وحجم الأثر).",
        "اختر 3 حوادث سابقة واقرأ الخط الزمني وتحليل السبب الجذري، وهل أُغلقت إجراءات الدروس المستفادة.",
        "اسأل عن أدوات التحليل الجنائي والعقد مع شركة تحليل جنائي خارجية، وتأكد من التقاط الذاكرة أولًا.",
        "عرض متوسط زمن الاكتشاف وزمن الاستجابة على لوحة مدير أمن المعلومات."
      ],
      "evidence": [
        "مقياس الخطورة",
        "تقارير الحوادث",
        "عقد التحليل الجنائي"
      ],
      "justification": "بدون تحليل السبب الجذري تُستغل نفس الثغرة مرة أخرى. الأدلة التي تُجمع دون سلسلة حفظ لا يمكن استخدامها في المحكمة أو في مطالبات التأمين."
    },
    "de": {
      "tldr": "Alarme werden nach einer Schweregradskala eingestuft, und Beweise werden mit Beweiskette gesichert, um die Grundursache zu finden.",
      "question": "Gibt es eine schriftliche Schweregradskala zur Einstufung von Vorfällen? Werden forensische Abbilder und Logs mit Beweiskette (Chain of Custody) gesichert? Wird nach jedem größeren Vorfall eine Ursachenanalyse durchgeführt und zur Verbesserung der Kontrollen genutzt?",
      "actions": [
        "Prüfen Sie die Schweregradskala (z. B. P1 bis P4 nach Datenart und Umfang der Auswirkung).",
        "Wählen Sie 3 vergangene Vorfälle und lesen Sie Zeitleiste und Ursachenanalyse und ob die Maßnahmen aus den Lehren abgeschlossen wurden.",
        "Fragen Sie nach dem Forensik-Werkzeugkasten und dem Vertrag mit einem externen Forensikunternehmen, und stellen Sie sicher, dass zuerst der Arbeitsspeicher gesichert wird.",
        "Durchschnittliche Zeit bis zur Erkennung und bis zur Reaktion im CISO-Dashboard anzeigen."
      ],
      "evidence": [
        "Schweregradskala",
        "Vorfallberichte",
        "Forensikvertrag"
      ],
      "justification": "Ohne Ursachenanalyse wird dieselbe Schwachstelle erneut ausgenutzt. Beweise ohne Beweiskette sind vor Gericht oder bei Versicherungsansprüchen nicht verwertbar."
    }
  },
  {
    "id": "VSC-01",
    "section": "VSC",
    "likelihood": 3,
    "impact": 4,
    "askWho": [
      "VRM",
      "LEGAL",
      "CISO"
    ],
    "refs": [
      "ISO:A.5.20",
      "CSF:GV.SC-05",
      "53:SR-6",
      "PCI:12.8.2",
      "PCI:12.8.3"
    ],
    "tldr": "Every vendor that touches bank data is listed, checked before signing, and bound by security terms.",
    "question": "Do you keep a list of all outside providers that store, process or could affect customer or card data, ranked by importance? Do you check their security before signing, and do contracts include security responsibility, right to audit, breach notice and data location?",
    "actions": [
      "Get the provider list and compare it with accounts payable records to find vendors that are missing.",
      "Read 3 critical vendor contracts and look for the security terms.",
      "Due diligence proof (questionnaires, SOC 2 reports, PCI certificates) should be dated before onboarding.",
      "Improvement: deeper checks for the most important vendors, lighter ones for the rest."
    ],
    "evidence": [
      "Vendor list",
      "Sample contracts",
      "Due diligence files"
    ],
    "justification": "Every vendor with a connection or a copy of the bank's data is part of its attack surface, and anything not written in the contract can't be enforced after an incident.",
    "presenter": 4,
    "ar": {
      "tldr": "كل مورّد يتعامل مع بيانات البنك مُدرج في قائمة، ويُفحص قبل التعاقد، وملزم بشروط أمنية.",
      "question": "هل تحتفظون بقائمة لكل المزوّدين الخارجيين الذين يخزّنون أو يعالجون بيانات العملاء أو البطاقات أو قد يؤثرون عليها، مرتبة حسب الأهمية؟ هل تفحصون أمانهم قبل التوقيع، وهل تتضمن العقود المسؤولية الأمنية وحق التدقيق والإبلاغ عن الاختراق ومكان البيانات؟",
      "actions": [
        "احصل على قائمة المزوّدين وقارنها بسجلات الحسابات الدائنة لإيجاد الموردين غير المدرجين.",
        "اقرأ 3 عقود لموردين حرجين وابحث عن الشروط الأمنية.",
        "يجب أن يكون إثبات العناية الواجبة (استبيانات، تقارير SOC 2، شهادات PCI) مؤرخًا قبل بدء التعامل.",
        "فحوصات أعمق للموردين الأهم، وأخف لبقية الموردين."
      ],
      "evidence": [
        "قائمة الموردين",
        "عينات من العقود",
        "ملفات العناية الواجبة"
      ],
      "justification": "كل مورّد لديه اتصال أو نسخة من بيانات البنك هو جزء من سطح الهجوم، وأي شيء غير مكتوب في العقد لا يمكن فرضه بعد وقوع حادث."
    },
    "de": {
      "tldr": "Jeder Lieferant, der mit Bankdaten in Berührung kommt, ist erfasst, wird vor Vertragsabschluss geprüft und an Sicherheitsklauseln gebunden.",
      "question": "Führen Sie eine nach Wichtigkeit geordnete Liste aller externen Anbieter, die Kunden- oder Kartendaten speichern, verarbeiten oder beeinflussen könnten? Prüfen Sie deren Sicherheit vor der Unterzeichnung, und enthalten die Verträge Sicherheitsverantwortung, Prüfrecht, Meldung von Sicherheitsvorfällen und Datenstandort?",
      "actions": [
        "Holen Sie die Anbieterliste ein und vergleichen Sie sie mit der Kreditorenbuchhaltung, um fehlende Lieferanten zu finden.",
        "Lesen Sie 3 Verträge mit kritischen Lieferanten und suchen Sie nach den Sicherheitsklauseln.",
        "Nachweise der Sorgfaltsprüfung (Fragebögen, SOC-2-Berichte, PCI-Zertifikate) sollten vor dem Onboarding datiert sein.",
        "Tiefere Prüfungen für die wichtigsten Lieferanten, leichtere für die übrigen."
      ],
      "evidence": [
        "Lieferantenliste",
        "Beispielverträge",
        "Unterlagen der Sorgfaltsprüfung"
      ],
      "justification": "Jeder Lieferant mit einer Verbindung oder einer Kopie der Bankdaten ist Teil der Angriffsfläche, und was nicht im Vertrag steht, lässt sich nach einem Vorfall nicht durchsetzen."
    }
  },
  {
    "id": "VSC-02",
    "section": "VSC",
    "likelihood": 2,
    "impact": 4,
    "askWho": [
      "VRM",
      "CLOUD",
      "MSSP"
    ],
    "refs": [
      "ISO:A.5.22",
      "CSF:GV.SC-07",
      "53:SA-9",
      "PCI:12.8.4",
      "PCI:12.8.5"
    ],
    "tldr": "Vendors' compliance is checked at least every year, and it is clear who owns each control.",
    "question": "Do you check each critical provider's security and PCI status at least every 12 months? Do you have a responsibility matrix that shows which controls the provider runs, which the bank runs, and which are shared, especially for cloud and managed security services?",
    "actions": [
      "Look at the current certificates and SOC 2 reports and the dates they cover.",
      "Go through the responsibility matrix for each cloud service and the MSSP and find controls nobody owns.",
      "Vendor remote access should use MFA, be time-limited and be logged.",
      "Improvement: ongoing outside security ratings for top vendors."
    ],
    "evidence": [
      "Yearly vendor reviews",
      "Responsibility matrix",
      "Vendor access logs"
    ],
    "justification": "In the cloud many gaps happen because each side thinks the other one handles a control. Writing down who does what removes this blind spot and makes it clear who is accountable.",
    "presenter": 4,
    "ar": {
      "tldr": "يُفحص امتثال الموردين سنويًا على الأقل، ويكون واضحًا من يملك كل ضابط رقابي.",
      "question": "هل تفحصون أمان كل مزوّد حرج وحالة امتثاله لـ PCI كل 12 شهرًا على الأقل؟ هل لديكم مصفوفة مسؤوليات توضح أي الضوابط يديرها المزوّد، وأيها يديرها البنك، وأيها مشترك، خاصة لخدمات السحابة والخدمات الأمنية المُدارة؟",
      "actions": [
        "راجع الشهادات وتقارير SOC 2 الحالية والفترات التي تغطيها.",
        "راجع مصفوفة المسؤوليات لكل خدمة سحابية ولمزوّد الخدمات الأمنية المُدارة (MSSP)، وابحث عن ضوابط بلا مالك.",
        "يجب أن يستخدم دخول الموردين عن بُعد MFA، وأن يكون محدودًا بوقت، وأن يُسجَّل.",
        "تقييمات أمنية خارجية مستمرة لأهم الموردين."
      ],
      "evidence": [
        "المراجعات السنوية للموردين",
        "مصفوفة المسؤوليات",
        "سجلات دخول الموردين"
      ],
      "justification": "في السحابة تحدث ثغرات كثيرة لأن كل طرف يظن أن الطرف الآخر يتولى ضابطًا ما. كتابة من يفعل ماذا تزيل هذه النقطة العمياء وتوضح من المسؤول."
    },
    "de": {
      "tldr": "Die Compliance der Lieferanten wird mindestens jährlich geprüft, und es ist klar, wem jede Kontrolle gehört.",
      "question": "Prüfen Sie die Sicherheit und den PCI-Status jedes kritischen Anbieters mindestens alle 12 Monate? Haben Sie eine Verantwortungsmatrix, die zeigt, welche Kontrollen der Anbieter, welche die Bank und welche beide gemeinsam betreiben, besonders bei Cloud- und Managed-Security-Diensten?",
      "actions": [
        "Sehen Sie sich die aktuellen Zertifikate und SOC-2-Berichte und die abgedeckten Zeiträume an.",
        "Gehen Sie die Verantwortungsmatrix für jeden Cloud-Dienst und den MSSP durch und finden Sie Kontrollen ohne Verantwortlichen.",
        "Fernzugriffe von Lieferanten sollten MFA nutzen, zeitlich begrenzt sein und protokolliert werden.",
        "Laufende externe Sicherheitsbewertungen für die wichtigsten Lieferanten."
      ],
      "evidence": [
        "Jährliche Lieferantenprüfungen",
        "Verantwortungsmatrix",
        "Zugriffsprotokolle der Lieferanten"
      ],
      "justification": "In der Cloud entstehen viele Lücken, weil jede Seite denkt, die andere kümmere sich um eine Kontrolle. Schriftlich festzuhalten, wer was tut, beseitigt diesen blinden Fleck und macht klar, wer verantwortlich ist."
    }
  },
  {
    "id": "VSC-03",
    "section": "VSC",
    "likelihood": 3,
    "impact": 5,
    "askWho": [
      "APPSEC",
      "VRM",
      "DEVOPS"
    ],
    "refs": [
      "ISO:A.5.21",
      "CSF:ID.RA-09",
      "53:SI-7(15)",
      "PCI:6.3.2"
    ],
    "tldr": "Software and updates are checked with signatures to prove they are real, and their parts are tracked.",
    "question": "Do you check code signatures on all software and updates before installing them? Do you keep a software bill of materials (SBOM) for in-house and vendor apps like mobile banking and core systems, and track open source parts for known weaknesses?",
    "actions": [
      "The update process should check the publisher's signature, not just an MD5 checksum from the same website.",
      "Ask for the SBOMs and composition scan results of the mobile app and core systems.",
      "The bank's own code signing keys should be in an HSM, with approval for each signing.",
      "Read the security requirements and code review rights in outsourced development contracts.",
      "Improvement: SBOMs and signed releases required in every new vendor contract."
    ],
    "evidence": [
      "SBOM",
      "Composition scan report",
      "Code signing process"
    ],
    "justification": "Attackers now often poison trusted updates instead of breaking in directly. A valid signature with the publisher's key proves where the software came from and that it wasn't changed, while MD5 collisions let attackers make a bad file with the same checksum.",
    "presenter": 4,
    "ar": {
      "tldr": "يُتحقق من البرمجيات والتحديثات بالتواقيع لإثبات أصالتها، وتُتتبَّع مكوناتها.",
      "question": "هل تتحققون من تواقيع الكود على كل البرمجيات والتحديثات قبل تثبيتها؟ هل تحتفظون بقائمة مكونات البرمجيات (SBOM) للتطبيقات الداخلية وتطبيقات الموردين مثل الخدمات المصرفية عبر الموبايل والأنظمة الأساسية، وتتتبعون مكونات المصدر المفتوح بحثًا عن ثغرات معروفة؟",
      "actions": [
        "يجب أن تتحقق عملية التحديث من توقيع الناشر، وليس فقط من مجموع MD5 من نفس الموقع.",
        "اطلب قوائم SBOM ونتائج فحص المكونات لتطبيق الموبايل والأنظمة الأساسية.",
        "يجب أن تكون مفاتيح توقيع الكود الخاصة بالبنك داخل HSM، مع موافقة لكل عملية توقيع.",
        "اقرأ المتطلبات الأمنية وحقوق مراجعة الكود في عقود التطوير الخارجي.",
        "اشتراط SBOM وإصدارات موقّعة في كل عقد جديد مع الموردين."
      ],
      "evidence": [
        "قائمة مكونات البرمجيات (SBOM)",
        "تقرير فحص المكونات",
        "إجراء توقيع الكود"
      ],
      "justification": "أصبح المهاجمون كثيرًا ما يسمّمون التحديثات الموثوقة بدلًا من الاقتحام المباشر. التوقيع الصحيح بمفتاح الناشر يثبت مصدر البرنامج وأنه لم يُعدَّل، بينما تسمح تصادمات MD5 للمهاجمين بصنع ملف ضار بنفس المجموع."
    },
    "de": {
      "tldr": "Software und Updates werden per Signatur auf Echtheit geprüft, und ihre Bestandteile werden nachverfolgt.",
      "question": "Prüfen Sie Codesignaturen aller Software und Updates vor der Installation? Führen Sie eine Software-Stückliste (SBOM) für eigene und Lieferanten-Anwendungen wie Mobile Banking und Kernsysteme und verfolgen Sie Open-Source-Bestandteile auf bekannte Schwachstellen?",
      "actions": [
        "Der Update-Prozess sollte die Signatur des Herausgebers prüfen, nicht nur eine MD5-Prüfsumme von derselben Website.",
        "Fordern Sie die SBOMs und die Ergebnisse der Komponentenscans für die Mobile App und die Kernsysteme an.",
        "Die bankeigenen Codesignaturschlüssel sollten in einem HSM liegen, mit Genehmigung für jede Signierung.",
        "Lesen Sie die Sicherheitsanforderungen und Code-Review-Rechte in Verträgen für ausgelagerte Entwicklung.",
        "SBOMs und signierte Releases in jedem neuen Lieferantenvertrag vorschreiben."
      ],
      "evidence": [
        "SBOM",
        "Bericht des Komponentenscans",
        "Prozess der Codesignierung"
      ],
      "justification": "Angreifer vergiften heute oft vertrauenswürdige Updates, statt direkt einzubrechen. Eine gültige Signatur mit dem Schlüssel des Herausgebers beweist, woher die Software stammt und dass sie nicht verändert wurde, während MD5-Kollisionen es Angreifern erlauben, eine schädliche Datei mit derselben Prüfsumme zu erzeugen."
    }
  }
];

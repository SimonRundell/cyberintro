/**
 * @file courseData.js
 * Course content for Cybersecurity Essentials — Year 9.
 * All module text, exercise configurations and quiz questions live here.
 * Edit this file to update course content without touching any React components.
 */

/**
 * @typedef {'tip'|'warning'|'fact'} InfoBoxType
 */

/**
 * @typedef {Object} InfoBox
 * @property {InfoBoxType} type - Controls colour and icon: 'tip' (green), 'warning' (amber), 'fact' (blue)
 * @property {string} content - Text displayed inside the callout box
 */

/**
 * @typedef {Object} DeepLearning
 * @property {string} title - Heading shown in the collapsed toggle button
 * @property {string} content - Extended explanation revealed when expanded
 * @property {string} link - External URL for further reading (opens in new tab)
 */

/**
 * @typedef {Object} Section
 * @property {string} id - Unique identifier (e.g. "s1-2"); must be unique across all modules
 * @property {string} heading - Section heading displayed as an <h2>
 * @property {string} [video] - Filename of an MP4 in /public/video/ (e.g. "intro.mp4"). When present,
 *   the player is shown and paragraphs are collapsed behind a "More info..." accordion.
 * @property {string} [videoSub] - Matching SRT subtitle filename in /public/video/ (e.g. "intro.srt")
 * @property {string} [videoTitle] - Caption displayed above the video player
 * @property {string[]} paragraphs - Ordered body paragraphs
 * @property {string[]} [keyPoints] - Short bullet-point takeaways shown in a highlighted block
 * @property {InfoBox} [infoBox] - Optional callout box appended after the paragraphs
 * @property {DeepLearning} [deeperLearning] - Optional "Dig Deeper" expandable panel
 */

/**
 * @typedef {Object} QuizQuestion
 * @property {number} id - Question number within the module (1-based)
 * @property {string} question - The question text presented to the student
 * @property {string[]} options - Exactly four answer options (A–D)
 * @property {number} correct - Zero-based index of the correct option
 * @property {string} explanation - Feedback shown immediately after the student answers
 */

/**
 * @typedef {Object} ThreatPair
 * @property {number} id - Unique pair identifier
 * @property {string} threat - Short threat-type label (left column)
 * @property {string} description - Matching description (right column, shuffled)
 */

/**
 * @typedef {Object} PhishingIssue
 * @property {string} id - Issue identifier matching a `selector` value
 * @property {string} label - Short label shown in the "found" chip list
 * @property {string} selector - Matches the `id` or `selector` field of the clickable element
 * @property {string} explanation - Explanation shown when the student clicks the issue
 */

/**
 * @typedef {Object} UrlEntry
 * @property {string} url - The URL string displayed in the browser-bar mockup
 * @property {boolean} safe - Whether the URL is genuinely safe
 * @property {string} explanation - Reason shown after the student makes their choice
 */

/**
 * @typedef {Object} MalwareItem
 * @property {number} id - Item identifier
 * @property {string} description - Behavioural description the student must classify
 * @property {string} correct - The correct malware-type label
 * @property {string[]} options - All available type labels the student can choose from
 */

/**
 * @typedef {Object} ScenarioOption
 * @property {string} text - Option label shown to the student
 * @property {boolean} correct - Whether this is the best choice
 * @property {string} feedback - Explanation shown after selection (correct or not)
 */

/**
 * @typedef {Object} ScenarioStep
 * @property {number} id - Step number (1-based)
 * @property {string} question - Decision question presented to the student
 * @property {ScenarioOption[]} options - Four choices; exactly one should be `correct: true`
 */

/**
 * @typedef {Object} Exercise
 * @property {string} type - Name of the React component to render (must match a key in ModulePage's EXERCISE_MAP)
 * @property {string} title - Exercise heading displayed above the component
 * @property {string} description - Instruction paragraph shown to the student
 * @property {ThreatPair[]} [pairs] - ThreatMatcher data
 * @property {UrlEntry[]} [urls] - UrlChecker data
 * @property {MalwareItem[]} [items] - MalwareSorter data
 * @property {Object} [email] - PhishingSpotter email object
 * @property {Object} [post] - SocialPost post object
 * @property {Object} [scenario] - ScenarioResponse scenario object
 */

/**
 * @typedef {Object} Module
 * @property {number} id - Module number (1–7); used as the localStorage key
 * @property {string} title - Display title shown in cards and the module hero
 * @property {string} subtitle - Short descriptor line beneath the title
 * @property {string} duration - Estimated reading + exercise time (e.g. "25 min")
 * @property {string} icon - Single emoji representing the module topic
 * @property {string} gradient - Tailwind `from-X to-Y` classes for the hero gradient fallback
 * @property {string} accentColor - Base Tailwind colour name used for theming accents
 * @property {string} heroImage - Unsplash URL for the module hero background image
 * @property {Section[]} sections - Ordered learning sections shown in the Learn tab
 * @property {Exercise} exercise - Configuration object passed as `data` prop to the exercise component
 * @property {QuizQuestion[]} quiz - Quiz questions for this module (5–7 items)
 */

/**
 * Ordered array of all seven course modules.
 * Import this wherever module data is needed; never mutate at runtime.
 *
 * @type {Module[]}
 */
export const MODULES = [
  {
    id: 1,
    title: "What is Cybersecurity?",
    subtitle: "Understanding the digital threat landscape",
    duration: "15 min",
    icon: "🛡️",
    gradient: "from-blue-800 to-indigo-950",
    accentColor: "blue",
    heroImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
    sections: [
      {
        id: "s1-1",
        heading: "The Digital World We Live In",
        video: "s1.1.mp4",
        videoSub: "s1.1.srt",
        videoTitle: "The Digital World We Live In",
        paragraphs: [
          "Technology is woven into almost every part of your daily life. You probably use your phone, tablet or laptop dozens of times a day — messaging friends, streaming music, playing games, doing homework, scrolling social media. Every time you do, you're creating data: information about who you are, where you go, what you like, and what you do.",
          "Cybersecurity is the practice of protecting that data — and the systems that hold it — from digital attacks. It covers everything from your personal social media accounts to the NHS computer systems that hold your medical records. When those systems are compromised, the effects can be serious: financial loss, stolen identities, disrupted services, and real harm to real people.",
          "Cybercrime is not rare or exotic. In the UK, millions of people are targeted every year — including teenagers. Hacked gaming accounts, stolen passwords, embarrassing photos shared without permission, online scams — these affect people your age every day."
        ],
        keyPoints: [
          "Cybersecurity protects computers, networks and data from unauthorised access or attack",
          "Cybercrime affects ordinary people of all ages, not just organisations",
          "Your personal data has real value — to you and to criminals"
        ],
        infoBox: {
          type: "fact",
          content: "The UK's National Cyber Security Centre (NCSC) blocked over 2.1 million online scams in a single year — that's nearly 6,000 every day."
        },
        deeperLearning: {
          title: "The NCSC Cyber Aware Campaign",
          content: "The National Cyber Security Centre runs the Cyber Aware campaign with guidance tailored to ordinary people. Their six recommended actions cover passwords, software updates, backups, 2FA, app permissions and phishing — the same topics you'll learn here.",
          link: "https://www.ncsc.gov.uk/cyberaware/home"
        }
      },
      {
        id: "s1-2",
        heading: "Types of Cyber Threats",
        video: "s1.2.mp4",
        videoSub: "s1.2.srt",
        videoTitle: "Types of Cyber Threats",
        paragraphs: [
          "Cyber threats come in many forms. Some are automated — software programs that scan the internet looking for easy targets. Others involve real people deliberately trying to deceive you. Most successful attacks combine both: automated tools that find weaknesses, and human manipulation that tricks victims into making mistakes.",
          "The main threat categories are: malware (malicious software designed to damage, steal or spy), phishing and social engineering (tricking people into revealing information or clicking dangerous links), hacking (gaining unauthorised access to accounts or systems), and ransomware (locking your files and demanding payment). You'll cover each of these in detail throughout this course.",
          "One of the most common misconceptions is that only famous people, wealthy individuals or large companies are targeted. In reality, attackers often prefer ordinary people precisely because they're less protected. Automated tools scan millions of accounts looking for weak passwords or unpatched software — yours could be one of them."
        ],
        keyPoints: [
          "Malware, phishing, hacking and ransomware are the main threat categories",
          "Automated attacks target millions of people at once — not just important targets",
          "Understanding threats is the first step to avoiding them"
        ],
        infoBox: {
          type: "warning",
          content: "You don't have to be famous or wealthy to be a cybercrime target. Attackers choose victims based on vulnerability — weak passwords, careless clicking — not on wealth or status."
        }
      },
      {
        id: "s1-3",
        heading: "You Are the First Line of Defence",
        video: "s1.3.mp4",
        videoSub: "s1.3.srt",
        videoTitle: "How bad guys trick good people",
        paragraphs: [
          "Here's something that might surprise you: the majority of successful cyber attacks don't work by breaking through firewalls or cracking complex encryption. They work because a human made a mistake. Clicking a dodgy link, using a weak password, ignoring a security update, trusting a message that seemed legitimate — these are the doors that attackers walk through.",
          "According to Verizon's annual Data Breach Investigations Report, over 74% of data breaches involve a human element. That's not a criticism — it's simply how attacks are designed. Criminals spend enormous effort making their attacks look convincing, creating panic and urgency so you act before you think.",
          "The good news is that knowledge is genuinely powerful. Once you know what a phishing email looks like, you're far less likely to fall for one. Once you use a strong, unique password, a basic hack can't touch your account. The skills you learn in this course will protect you and the people around you."
        ],
        keyPoints: [
          "74% of data breaches involve a human factor (Verizon DBIR 2023)",
          "Attackers deliberately create panic and urgency so you act without thinking",
          "Understanding how attacks work dramatically reduces your risk"
        ],
        infoBox: {
          type: "tip",
          content: "Stop and think before you click. Most cyber attacks rely on you acting quickly and impulsively. Taking five seconds to question whether something is genuine can be the difference between safety and compromise."
        },
        deeperLearning: {
          title: "The Psychology of Social Engineering",
          content: "Security researchers study why humans fall for scams even when they know the risks. Common psychological triggers used by attackers include urgency ('act now or lose access'), authority ('this is your bank calling'), scarcity ('only 24 hours left') and fear ('your account has been suspended'). Recognising these tactics is a superpower.",
          link: "https://www.ncsc.gov.uk/guidance/social-engineering"
        }
      }
    ],
    exercise: {
      type: "ThreatMatcher",
      title: "Match the Threat",
      description: "Can you match each cyber threat type to its correct description? Click a threat name on the left, then click its matching description on the right.",
      pairs: [
        { id: 1, threat: "Phishing", description: "A fake message designed to trick you into revealing passwords or personal information" },
        { id: 2, threat: "Ransomware", description: "Malware that locks your files and demands payment to restore access" },
        { id: 3, threat: "Hacking", description: "Gaining unauthorised access to a computer system or account" },
        { id: 4, threat: "Data Breach", description: "When sensitive information is exposed or stolen without authorisation" }
      ]
    },
    quiz: [
      {
        id: 1,
        question: "What does 'cybersecurity' mean?",
        options: [
          "Protecting computer systems and data from digital attacks",
          "Making computers run faster",
          "Designing websites and apps",
          "Writing computer programs"
        ],
        correct: 0,
        explanation: "Cybersecurity is the practice of protecting computers, networks, programs and data from digital attacks, unauthorised access or damage."
      },
      {
        id: 2,
        question: "Which of the following is NOT a type of cyber threat?",
        options: [
          "Phishing",
          "Ransomware",
          "Defragmentation",
          "Hacking"
        ],
        correct: 2,
        explanation: "Defragmentation is a process that reorganises your hard drive for better performance — it's a maintenance tool, not a threat. The others are all genuine cyber threats."
      },
      {
        id: 3,
        question: "According to cybersecurity research, what is the most common reason cyber attacks succeed?",
        options: [
          "Firewalls being turned off",
          "Outdated antivirus software",
          "Human error or manipulation",
          "Slow internet connections"
        ],
        correct: 2,
        explanation: "Verizon's annual Data Breach Investigations Report found that over 74% of breaches involve a human element — being tricked, using weak passwords, or making a mistake."
      },
      {
        id: 4,
        question: "Who is most likely to be targeted by automated cyber attacks?",
        options: [
          "Only famous people and celebrities",
          "Only large companies and banks",
          "Only people with a lot of money",
          "Anyone — attackers look for easy targets, not specific people"
        ],
        correct: 3,
        explanation: "Automated attacks scan millions of accounts simultaneously looking for weak passwords or unpatched systems. You don't need to be wealthy or famous to be targeted."
      },
      {
        id: 5,
        question: "Which UK organisation is responsible for improving national cybersecurity?",
        options: [
          "OFCOM",
          "NCSC (National Cyber Security Centre)",
          "Companies House",
          "NHS Digital"
        ],
        correct: 1,
        explanation: "The NCSC (National Cyber Security Centre) is the UK government authority on cybersecurity. They provide guidance for individuals, businesses, and government."
      }
    ]
  },
  {
    id: 2,
    title: "Passwords & Account Security",
    subtitle: "Create strong passwords and lock down your accounts",
    duration: "25 min",
    icon: "🔐",
    gradient: "from-violet-800 to-purple-950",
    accentColor: "violet",
    heroImage: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=1200&q=80",
    sections: [
      {
        id: "s2-1",
        heading: "Why Passwords Matter",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "Why Passwords Matter",
        paragraphs: [
          "Your password is the key to your digital life. Lose control of it, and you lose control of your email, social media, gaming accounts, shopping history, photos — and potentially far more. Many people reuse the same password across multiple sites, which means one compromised account can cascade into many.",
          "Attackers use several methods to crack passwords. Brute force attacks try millions of common passwords automatically. Dictionary attacks try lists of real words and common substitutions (like replacing 'a' with '@'). Credential stuffing uses passwords stolen from one data breach to try to log in to other services — so if your password leaked on one site and you used it elsewhere, every account is now at risk.",
          "Data breaches happen constantly. Billions of email and password combinations are available on the dark web, often from breaches of websites you've already forgotten you registered on. You can check if your email has been involved in a breach at haveibeenpwned.com — the results are often sobering."
        ],
        keyPoints: [
          "Reusing passwords means one breach can compromise many accounts",
          "Billions of username/password combinations are available to attackers from past breaches",
          "Credential stuffing uses stolen passwords to attack other services automatically"
        ],
        infoBox: {
          type: "warning",
          content: "Password reuse is one of the biggest security risks most people take. If you use the same password for your email, gaming accounts and school login, a breach of any one of those puts them all at risk."
        }
      },
      {
        id: "s2-2",
        heading: "What Makes a Strong Password?",
        video: "s2.2.mp4",
        videoSub: "s2.2.srt",
        videoTitle: "What Makes a Strong Password?",
        paragraphs: [
          "A strong password is one that takes a very long time for an automated system to guess. Length is the single most important factor — a 20-character password is vastly harder to crack than an 8-character one, even if the short one has symbols in it. Think of it mathematically: each additional character multiplies the number of possibilities.",
          "Passphrases are one of the best approaches: four or more random words strung together (like 'coffee-purple-dragon-lamp') are long, memorable, and extremely hard to guess. They beat complex but short passwords like 'P@$$w0rd' in both security and memorability.",
          "Common mistakes to avoid: using your name, birthday or pet's name; using 'password', '123456' or 'qwerty'; replacing letters with similar-looking symbols (hackers know all those tricks too); using the same password everywhere."
        ],
        keyPoints: [
          "Length is the single most important factor — longer is always stronger",
          "Passphrases (four+ random words) are both secure and memorable",
          "Never use personal information, common words, or predictable substitutions"
        ],
        infoBox: {
          type: "tip",
          content: "Try a passphrase: three or four random, unrelated words joined by hyphens or spaces. 'correct-horse-battery-staple' is far stronger than 'P@$$w0rd123' and much easier to remember."
        },
        deeperLearning: {
          title: "How Long Does It Take to Crack a Password?",
          content: "Modern password-cracking tools can test billions of guesses per second on a standard computer. An 8-character password using letters and numbers can be cracked in minutes. A 12-character random password takes years. A 16-character passphrase could take longer than the age of the universe. Every extra character matters enormously.",
          link: "https://www.security.org/how-secure-is-my-password/"
        }
      },
      {
        id: "s2-3",
        heading: "Password Managers",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "Password Managers",
        paragraphs: [
          "A password manager is software that stores all your passwords securely in an encrypted vault. You only need to remember one strong master password — the manager remembers and fills in all the others. This means you can have a unique, random, complex password for every single account without having to remember any of them.",
          "Password managers like Bitwarden (free, open-source), 1Password, and Dashlane also generate strong random passwords for you when you create new accounts. They can automatically fill in login forms, work across all your devices, and alert you if any of your passwords appear in a known data breach.",
          "Many people worry that putting all their passwords in one place is risky. In practice, a reputable password manager protected by a strong master password and two-factor authentication is far safer than the alternative: reusing weak passwords or writing them on paper."
        ],
        keyPoints: [
          "Password managers let you have unique, strong passwords for every account",
          "You only need to remember one master password",
          "Reputable managers like Bitwarden are free and open-source"
        ],
        infoBox: {
          type: "tip",
          content: "Bitwarden is a free, open-source password manager recommended by security experts. Your school or parents may already use one — ask them if they can help you set one up."
        }
      },
      {
        id: "s2-4",
        heading: "Two-Factor Authentication (2FA)",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "Two-Factor Authentication (2FA)",
        paragraphs: [
          "Two-factor authentication (2FA) adds a second layer of security to your accounts. Even if someone has your password, they still can't log in without the second factor. It's like having a key to your house but also needing a fingerprint to open the door.",
          "The three types of authentication are: something you know (password), something you have (your phone for a code), and something you are (fingerprint or face). 2FA combines at least two of these. The most common forms are: SMS codes (a text message with a one-time code), authenticator apps (like Google Authenticator or Microsoft Authenticator, which generate codes on your phone), and physical security keys.",
          "SMS codes are convenient but have weaknesses — your phone number can be hijacked through SIM-swapping attacks. Authenticator apps are more secure. Regardless, any 2FA is much better than no 2FA. Enable it on every account that offers it, starting with your email — your email controls your ability to reset all other accounts."
        ],
        keyPoints: [
          "2FA means attackers need your password AND your phone to log in",
          "Enable 2FA on your email account first — it's the master key to everything else",
          "Authenticator apps (Google/Microsoft Authenticator) are more secure than SMS codes"
        ],
        infoBox: {
          type: "fact",
          content: "Microsoft research found that enabling 2FA blocks 99.9% of automated account attacks. It's the single most effective step you can take to secure your accounts."
        },
        deeperLearning: {
          title: "SIM-Swapping Attacks",
          content: "SIM swapping is when attackers convince your mobile network to transfer your phone number to a SIM card they control. Once done, they receive your SMS 2FA codes and can reset your passwords. This has been used against celebrities and crypto holders. Using an authenticator app instead of SMS sidesteps this risk entirely.",
          link: "https://www.ncsc.gov.uk/guidance/setting-two-factor-authentication-2fa"
        }
      }
    ],
    exercise: {
      type: "PasswordStrength",
      title: "Password Strength Tester",
      description: "Type different passwords to see how strong they are. Try your usual approach first, then experiment to see what makes a difference. You need to test at least three passwords and find one rated 'Strong'."
    },
    quiz: [
      {
        id: 1,
        question: "Which of the following passwords is the STRONGEST?",
        options: [
          "Password123!",
          "MyBirthday1990",
          "correct-horse-battery-staple",
          "P@$$w0rd"
        ],
        correct: 2,
        explanation: "'correct-horse-battery-staple' is a passphrase — long, memorable, and made of random words. At 28 characters it would take centuries to crack. The others are short or use predictable patterns."
      },
      {
        id: 2,
        question: "What is 'credential stuffing'?",
        options: [
          "Writing passwords on a sticky note",
          "Using passwords stolen from one breach to try logging in to other services",
          "A type of malware that steals passwords",
          "Encrypting your passwords in a manager"
        ],
        correct: 1,
        explanation: "Credential stuffing is when attackers take username/password pairs from one data breach and automatically try them on other sites. This is why password reuse is so dangerous."
      },
      {
        id: 3,
        question: "What does 2FA stand for?",
        options: [
          "Two-Frequency Algorithm",
          "Two-File Access",
          "Two-Factor Authentication",
          "Twin Firewall Application"
        ],
        correct: 2,
        explanation: "2FA stands for Two-Factor Authentication — a security method that requires two separate proofs of identity before granting access to an account."
      },
      {
        id: 4,
        question: "What is the safest way to manage lots of different passwords?",
        options: [
          "Write them all in a notebook",
          "Use the same password for everything",
          "Use a password manager",
          "Make them all short and easy to remember"
        ],
        correct: 2,
        explanation: "A password manager stores all your passwords in an encrypted vault so you can have a unique, strong password for every account without needing to remember them all."
      },
      {
        id: 5,
        question: "Which is the WEAKEST form of 2FA?",
        options: [
          "A hardware security key",
          "An authenticator app",
          "A fingerprint scanner",
          "An SMS text message code"
        ],
        correct: 3,
        explanation: "SMS codes are convenient but vulnerable to SIM-swapping attacks, where criminals redirect your phone number to their own SIM card to intercept your codes. Any 2FA beats none, but authenticator apps are safer."
      },
      {
        id: 6,
        question: "What single factor is MOST important in making a password strong?",
        options: [
          "Using special characters like £ and @",
          "Including at least one number",
          "Starting with a capital letter",
          "Length — longer passwords are exponentially harder to crack"
        ],
        correct: 3,
        explanation: "Length is the most important factor. Each additional character multiplies the number of possible combinations. A 20-character password made of random words vastly outperforms an 8-character password with special characters."
      }
    ]
  },
  {
    id: 3,
    title: "Phishing, Smishing & Vishing",
    subtitle: "Recognise and resist social engineering attacks",
    duration: "30 min",
    icon: "🎣",
    gradient: "from-red-800 to-rose-950",
    accentColor: "red",
    heroImage: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&w=1200&q=80",
    sections: [
      {
        id: "s3-1",
        heading: "What is Social Engineering?",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "What is Social Engineering?",
        paragraphs: [
          "Social engineering is the art of manipulating people into giving away information or taking actions they shouldn't. Rather than hacking technical systems, social engineers hack humans — exploiting trust, fear, urgency, and authority to make people act without thinking.",
          "Phishing, smishing and vishing are all forms of social engineering. The word 'phishing' is a deliberate misspelling of 'fishing' — attackers cast a wide net and see who takes the bait. Modern attacks can be highly sophisticated, with realistic logos, convincing language, and carefully faked details. Even technically savvy people can be fooled.",
          "What makes social engineering so effective is that it bypasses technical defences entirely. The best firewall in the world won't stop you from clicking a link in an email you believe is from your bank."
        ],
        keyPoints: [
          "Social engineering manipulates humans rather than hacking technical systems",
          "Common triggers: urgency, fear, authority, and false trust",
          "Even security professionals can be fooled by sophisticated attacks"
        ],
        infoBox: {
          type: "warning",
          content: "Attackers deliberately create a sense of panic and urgency ('your account will be deleted in 24 hours!') so you act before thinking. If a message makes you feel pressured to act immediately, that's a red flag."
        }
      },
      {
        id: "s3-2",
        heading: "Phishing Emails",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "Phishing Emails",
        paragraphs: [
          "Phishing emails impersonate trusted organisations — banks, HMRC, Apple, PayPal, Royal Mail, Netflix — to trick you into clicking a link and entering your credentials on a fake website. The emails look convincing: they copy the real company's logo, branding and layout. The links even show URLs that look plausible until you look closely.",
          "Key red flags to look for: a sender email address that doesn't match the real company (e.g. 'security@paypa1-secure.com' instead of 'paypal.com'); urgent or threatening language ('your account will be suspended'); a generic greeting ('Dear Valued Customer') instead of your name; requests for personal information or login credentials; and links where hovering reveals a suspicious URL.",
          "When in doubt, never click the link in the email. Instead, open a new browser tab and go directly to the website by typing its address yourself — or call the company on a number you find on their official website, not one in the email."
        ],
        keyPoints: [
          "Check the sender's actual email address, not just the display name",
          "Hover over links before clicking — the URL shown may be different to where it goes",
          "Legitimate companies never ask for your password by email",
          "When in doubt, go directly to the website — don't click the email link"
        ],
        infoBox: {
          type: "tip",
          content: "To check a link without clicking it: on desktop, hover your mouse over it and the real URL appears in the status bar at the bottom of the browser. On mobile, long-press the link to see the destination."
        },
        deeperLearning: {
          title: "Spear Phishing and Whaling",
          content: "Most phishing is 'spray and pray' — millions of identical emails sent to random addresses. But 'spear phishing' is targeted: attackers research a specific person (using their social media, LinkedIn, or company website) and craft a personalised, believable message. 'Whaling' targets senior executives. These targeted attacks are far more convincing and dangerous.",
          link: "https://www.ncsc.gov.uk/guidance/phishing"
        }
      },
      {
        id: "s3-3",
        heading: "Smishing — SMS Phishing",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "Smishing — SMS Phishing",
        paragraphs: [
          "Smishing is phishing via text message (SMS). You might receive a text claiming to be from Royal Mail ('your parcel is waiting — pay £2.99'), your bank ('unusual activity detected'), HMRC ('you're due a tax refund'), or even a friend ('I'm stuck abroad and need money'). The text usually contains a link to a fake website.",
          "What makes smishing particularly dangerous is that texts feel more personal and immediate than emails. Many people are more guarded with email but let their guard down with texts. Additionally, mobile browsers don't always make it easy to inspect URLs before visiting them.",
          "Common UK smishing scams: fake parcel delivery notifications (often Royal Mail or Evri), bank fraud alerts, HMRC tax rebates, fake missed call charges, and 'Hi Mum/Dad' scams pretending to be a family member in trouble. If you receive a suspicious text, don't click any links — visit the organisation's official website directly or call them using a number from their official site."
        ],
        keyPoints: [
          "Smishing = phishing via text message (SMS)",
          "Common scams: fake parcel deliveries, bank alerts, HMRC rebates",
          "Forward suspicious texts to 7726 (spells SPAM on a keypad) — it's a free UK reporting number"
        ],
        infoBox: {
          type: "fact",
          content: "You can report suspicious text messages in the UK by forwarding them to 7726. This is free and the number works on all major UK networks. Reports help networks block scam messages."
        }
      },
      {
        id: "s3-4",
        heading: "Vishing — Voice / Phone Scams",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "Vishing — Voice / Phone Scams",
        paragraphs: [
          "Vishing (voice phishing) involves scam phone calls where attackers pretend to be someone trustworthy — your bank, HMRC, the police, Microsoft, or even a family member. These calls can be highly convincing: callers may already know your name, address, or partial account details (from public records or previous data breaches) to make themselves seem legitimate.",
          "Common vishing scripts: 'We've noticed suspicious activity on your account and need to verify your details'; 'This is HMRC — you have an outstanding tax bill and will be arrested if you don't pay immediately'; 'Your computer has a virus — we're from Microsoft and need remote access to fix it.' The last one (fake tech support) is particularly common and targets older people.",
          "Your real bank will NEVER ask for your full PIN, password, or to transfer money to a 'safe account'. HMRC will NEVER threaten immediate arrest by phone. Microsoft NEVER makes unsolicited calls about your computer. If you're suspicious, hang up. Call back on the official number found on the company's website or on the back of your card — and use a different phone if possible, as some scammers keep the line open."
        ],
        keyPoints: [
          "Your bank will never ask for your full PIN or password over the phone",
          "HMRC never threatens arrest by phone — it's always a scam",
          "Microsoft never makes unsolicited calls about your computer",
          "Hang up and call back on the official number if unsure"
        ],
        infoBox: {
          type: "warning",
          content: "After hanging up on a suspicious call, use a DIFFERENT phone to call back. Some scammers stay on the line to intercept your call — they play a fake dial tone and pretend to be the bank when you 'call back' using the same handset."
        }
      },
      {
        id: "s3-5",
        heading: "What To Do",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "What To Do",
        paragraphs: [
          "If you receive a suspicious message (email, text or call): Stop — don't click any links, don't provide any information. Think — does this make sense? Is the sender who they claim to be? Verify — contact the organisation directly using a number or address from their official website, not from the message.",
          "If you think you've already fallen for a phishing attack: change your passwords immediately (starting with your email account), enable 2FA on affected accounts, contact your bank if financial details were shared, report it to Action Fraud (actionfraud.police.uk), and report suspicious emails to report@phishing.gov.uk.",
          "Report suspicious emails to report@phishing.gov.uk (this is NCSC's live service — they investigate and take down fake sites). Forward suspicious texts to 7726. Don't feel ashamed if you were caught out — these attacks are professionally designed to be convincing."
        ],
        keyPoints: [
          "Stop → Think → Verify before acting on any unexpected request",
          "Report phishing emails to report@phishing.gov.uk",
          "Forward suspicious texts to 7726",
          "If caught out: change passwords, enable 2FA, contact your bank"
        ],
        infoBox: {
          type: "tip",
          content: "Set a family rule: never give personal information (passwords, card numbers, PINs) in response to an unexpected contact, no matter how convincing it seems. Always verify through an independent, trusted route."
        }
      }
    ],
    exercise: {
      type: "PhishingSpotter",
      title: "Spot the Phishing Email",
      description: "Study this email carefully. Click on anything that looks suspicious to reveal why it is a red flag. You need to find all 6 issues to complete the exercise.",
      email: {
        from: "security@paypa1-secure.com",
        fromDisplay: "PayPal Security",
        subject: "URGENT: Your account has been suspended — verify immediately",
        date: "Today, 11:47 PM",
        body: [
          { id: "greeting", text: "Dear Valued Customer," },
          { id: "body1", text: "We have detected suspicious activity on your PayPal account. Your account has been SUSPENDED for your protection." },
          { id: "deadline", text: "You must verify your account details within 24 HOURS or your account will be permanently deleted and any pending payments cancelled." },
          { id: "link", text: "Click here to verify your account: http://paypa1-account-verify.ru/login" },
          { id: "threat", text: "Failure to act immediately will result in permanent loss of your account and funds. Do NOT ignore this message." },
          { id: "sign-off", text: "Regards, PayPal Security Team" }
        ],
        issues: [
          { id: "from", label: "Fake sender address", selector: "header-from", explanation: "The address is 'paypa1-secure.com' — notice the number '1' (one) instead of the letter 'l' in 'paypal'. This is called typosquatting — a fake domain designed to look real at a glance." },
          { id: "subject", label: "Panic-inducing subject line", selector: "header-subject", explanation: "'URGENT' and 'suspended' are designed to make you panic and act without thinking. This urgency trigger is one of the most common phishing tactics." },
          { id: "greeting", label: "Generic greeting", selector: "greeting", explanation: "Real companies that hold your account know your name. 'Dear Valued Customer' is generic — a sign the sender doesn't actually know who you are." },
          { id: "deadline", label: "Artificial 24-hour deadline", selector: "deadline", explanation: "False time pressure ('24 HOURS or else') is designed to stop you thinking clearly and force a quick, impulsive reaction. Legitimate organisations give you reasonable time to respond." },
          { id: "link", label: "Suspicious URL", selector: "link", explanation: "The link goes to 'paypa1-account-verify.ru' — a completely different website from PayPal. The '.ru' domain (Russia) is unusual for a UK/US company. Never click a link like this." },
          { id: "threat", label: "Threatening language", selector: "threat", explanation: "Threatening permanent loss of account and funds is a scare tactic. Real companies don't threaten you in automated emails — they have customer service teams to resolve issues." }
        ],
        decoys: [
          { id: "header-date", selector: "header-date", label: "Late-night send time", explanation: "Automated email systems send messages at all hours — timing alone is not a reliable phishing indicator. Focus on the sender's domain, the greeting, and the link destination instead." },
          { id: "body1", selector: "body1", label: "Alarming account content", explanation: "Legitimate security emails do mention suspended accounts — this content alone is not a red flag. The real clues are the fake sender domain, the generic greeting, the 24-hour deadline, and the suspicious link." },
          { id: "sign-off", selector: "sign-off", label: "'Security Team' sign-off", explanation: "Many companies sign automated security emails from a team name rather than an individual. The sign-off alone is not suspicious — focus on the sender address and the link destination." }
        ]
      }
    },
    quiz: [
      {
        id: 1,
        question: "What is 'phishing'?",
        options: [
          "Searching for personal information online",
          "Fraudulent messages that trick people into revealing personal information or clicking dangerous links",
          "A type of computer virus that infects files",
          "An unauthorised attempt to access a network"
        ],
        correct: 1,
        explanation: "Phishing is when attackers send fraudulent messages (usually emails) impersonating trusted organisations to trick people into revealing passwords, financial details, or clicking malicious links."
      },
      {
        id: 2,
        question: "Which of the following is a red flag in a potential phishing email?",
        options: [
          "The sender's email address matches the company's official domain",
          "The email addresses you by your full name",
          "Urgent language like 'Your account will be deleted in 24 hours!'",
          "The email contains no links or attachments"
        ],
        correct: 2,
        explanation: "Urgency is one of the most common phishing tactics — it's designed to make you act impulsively without checking whether the message is genuine. Slow down and verify."
      },
      {
        id: 3,
        question: "What is 'smishing'?",
        options: [
          "Phishing via email",
          "Phishing via phone calls",
          "Phishing via text messages (SMS)",
          "Phishing via social media"
        ],
        correct: 2,
        explanation: "Smishing is phishing carried out via SMS (text messages). Common examples include fake Royal Mail parcel notifications, bank fraud alerts, and HMRC tax rebate messages."
      },
      {
        id: 4,
        question: "You get a text from 'Royal Mail' saying you must pay £2.99 for a parcel. What should you do?",
        options: [
          "Click the link and pay — it's only £2.99",
          "Reply to the message asking for more details",
          "Go directly to the Royal Mail website (not via the link) to check for any parcel",
          "Forward it to your friends to warn them"
        ],
        correct: 2,
        explanation: "Never click links in unexpected text messages. Go directly to the company's official website by typing the address yourself. Royal Mail's site is royalmail.com."
      },
      {
        id: 5,
        question: "Your bank calls to say your account has been compromised and asks for your full PIN 'for security'. What do you do?",
        options: [
          "Provide the PIN — they said it's for your security",
          "Give the first two digits only",
          "Hang up and call your bank back on the number printed on your debit card",
          "Ask them to email you instead"
        ],
        correct: 2,
        explanation: "Your bank will NEVER ask for your full PIN over the phone. Hang up and call back using the official number from your card or the bank's website — and use a different phone if possible."
      },
      {
        id: 6,
        question: "Which UK number can you forward suspicious text messages to?",
        options: [
          "101",
          "7726 (SPAM)",
          "999",
          "0800 111 0180"
        ],
        correct: 1,
        explanation: "Forwarding suspicious texts to 7726 (which spells SPAM on a phone keypad) is a free UK reporting service. Your network operator investigates and can block scam numbers."
      },
      {
        id: 7,
        question: "Which of the following is a genuine red flag on a sender's email address?",
        options: [
          "paypal@paypal.com",
          "support@amazon.co.uk",
          "security@paypa1-secure.com",
          "noreply@bbc.co.uk"
        ],
        correct: 2,
        explanation: "'paypa1-secure.com' uses a '1' (number one) instead of 'l' in 'paypal' — this is typosquatting. The domain is also 'paypa1-secure.com' rather than 'paypal.com'. Always check the full domain carefully."
      }
    ]
  },
  {
    id: 4,
    title: "Safe Browsing & Online Safety",
    subtitle: "Navigate the web securely and protect your privacy",
    duration: "25 min",
    icon: "🌐",
    gradient: "from-emerald-800 to-green-950",
    accentColor: "emerald",
    heroImage: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
    sections: [
      {
        id: "s4-1",
        heading: "HTTPS and the Padlock",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "HTTPS and the Padlock",
        paragraphs: [
          "When you visit a website, the address bar shows either 'http://' or 'https://'. The 'S' stands for Secure — it means the connection between your browser and the website is encrypted. Nobody eavesdropping on your internet traffic (such as on a public Wi-Fi network) can read the content of your communications with the site.",
          "Modern browsers show a padlock icon (or similar) for HTTPS sites. However, there's an important caveat: HTTPS tells you the connection is encrypted, NOT that the website itself is trustworthy or legitimate. A phishing website can and often does use HTTPS. The padlock means 'your connection to this site is private', not 'this site is safe to use'.",
          "For any site where you're entering sensitive information (passwords, bank details, personal data), always check the address bar. If you don't see HTTPS, do not enter any personal information."
        ],
        keyPoints: [
          "HTTPS means your connection is encrypted, not that the site is trustworthy",
          "Always check for HTTPS before entering passwords or payment details",
          "The padlock = private connection; it does NOT = safe or legitimate website"
        ],
        infoBox: {
          type: "warning",
          content: "A padlock icon does NOT mean a website is genuine. Phishing sites often use HTTPS too. Always check the domain name carefully — not just whether there's a padlock."
        }
      },
      {
        id: "s4-2",
        heading: "Suspicious Websites and URLs",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "Suspicious Websites and URLs",
        paragraphs: [
          "Attackers create websites designed to look like legitimate ones. They use several techniques to make fake URLs look convincing. Typosquatting registers domain names very similar to real ones — 'paypa1.com', 'amaz0n.co.uk', 'gooogle.com'. Subdomain tricks put a legitimate-looking name in the subdomain — 'paypal.com.scammer.net' looks like it might be PayPal but the actual domain is 'scammer.net'.",
          "When checking a URL, look at the core domain name (the bit before .com, .co.uk, .net etc.) very carefully. Ignore everything before it (subdomains) and everything after the first slash (the path). 'www.paypal.com/login' is fine. 'www.paypal.com.secure-verify.net/login' is a fake — the real domain here is 'secure-verify.net'.",
          "Other signs of a suspicious website: poor design or spelling errors; no 'About Us', 'Contact' or 'Privacy Policy' pages; requests for unnecessary personal information; offers that seem too good to be true (free iPhones, prize wins, huge discounts on luxury goods)."
        ],
        keyPoints: [
          "Focus on the core domain name — ignore subdomains and paths when checking legitimacy",
          "Typosquatting creates fake domains that look almost identical to real ones",
          "If an offer looks too good to be true, it almost certainly is"
        ],
        infoBox: {
          type: "tip",
          content: "To find the real domain of a URL: start from the first single slash (/) and work backwards. The domain is between the last '://' and the first '/'. In 'https://paypal.com.scammer.net/login' — the domain is 'scammer.net', not 'paypal.com'."
        }
      },
      {
        id: "s4-3",
        heading: "Downloads and Software",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "Downloads and Software",
        paragraphs: [
          "Malicious software often hides inside seemingly legitimate downloads. Games, apps, cracked software, browser extensions, and even PDF files can all carry malware. The safest rule: only download software from official sources — the developer's own website or official app stores (Apple App Store, Google Play, Microsoft Store).",
          "Be especially wary of: software advertised through pop-ups; cracked or 'free' versions of paid software (these almost always contain malware); browser extensions from unofficial sources; files sent via email or messaging apps from people you don't know well. A seemingly innocuous file name like 'invoice.pdf.exe' is actually an executable program — the '.exe' is the real extension that Windows hides by default.",
          "When installing any software, read the installer screens carefully. Many legitimate programs bundle unwanted 'extras' (toolbars, search engine changes, extra programs) that you agree to by clicking through without reading. Always choose 'Custom' or 'Advanced' install options if available."
        ],
        keyPoints: [
          "Only download software from official websites or trusted app stores",
          "Cracked or 'free' versions of paid software almost always contain malware",
          "Read installer screens carefully — bundled extras can change your settings"
        ],
        infoBox: {
          type: "warning",
          content: "Free cracked software is never actually free. You pay with your data, your account credentials, or your computer's processing power (used to mine cryptocurrency for attackers while you sleep)."
        }
      },
      {
        id: "s4-4",
        heading: "Public Wi-Fi Risks",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "Public Wi-Fi Risks",
        paragraphs: [
          "Public Wi-Fi networks — in cafes, libraries, shopping centres, hotels and schools — are convenient but come with risks. On an open (unencrypted) network, other users connected to the same network can potentially intercept your internet traffic. This is called a 'man-in-the-middle' attack.",
          "Attackers can also set up fake Wi-Fi hotspots with convincing names ('Starbucks Free WiFi', 'McDonalds Guest') that you connect to thinking it's legitimate. All your unencrypted traffic then passes through their device.",
          "To stay safer on public Wi-Fi: use HTTPS websites (which encrypt your traffic even on open networks); avoid accessing banking, medical or other sensitive accounts; use a VPN (Virtual Private Network), which encrypts all your device's internet traffic — many are available free for personal use. If you're unsure, mobile data is generally safer than public Wi-Fi for sensitive activities."
        ],
        keyPoints: [
          "On open Wi-Fi, other users can potentially see your unencrypted traffic",
          "Fake hotspots with convincing names are used to intercept connections",
          "A VPN encrypts all your traffic — use one on public networks"
        ],
        infoBox: {
          type: "tip",
          content: "Most public Wi-Fi traffic goes through HTTPS nowadays, which protects the content even if someone is snooping. But still avoid logging into sensitive accounts like banking or email on public Wi-Fi if you can help it."
        },
        deeperLearning: {
          title: "How VPNs Work",
          content: "A VPN (Virtual Private Network) creates an encrypted tunnel between your device and a VPN server. All your internet traffic passes through this tunnel, making it unreadable to anyone watching your local network. Free VPNs exist but vary in trustworthiness — some log and sell your data. The NCSC recommends paid VPNs from reputable providers for sensitive use.",
          link: "https://www.ncsc.gov.uk/guidance/vpns"
        }
      },
      {
        id: "s4-5",
        heading: "Browser Privacy — Cookies, Trackers and Incognito Mode",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "Browser Privacy — Cookies, Trackers and Incognito Mode",
        paragraphs: [
          "Websites use cookies (small files stored in your browser) to remember you between visits. Some cookies are essential — they let you stay logged in, remember your shopping basket, or store your preferences. Others are tracking cookies used to follow you across different websites and build a profile of your interests for advertising.",
          "Browser extensions and third-party trackers can also monitor your browsing habits. Your browser's privacy settings let you block third-party cookies and trackers. Browsers like Firefox and Safari block many trackers by default. You can also use browser extensions like uBlock Origin (ad/tracker blocker) for additional protection.",
          "Private browsing mode (Incognito in Chrome, Private Window in Firefox/Safari) does NOT make you anonymous online. It prevents your browser from saving your history, cookies, and form data on your device — but websites, your internet service provider, and your school or employer's network can still see what you're doing. It's useful for preventing local tracking (e.g. searching for a gift on a shared family computer) but provides no protection from the websites themselves."
        ],
        keyPoints: [
          "Essential cookies = useful; tracking cookies = follow you across the web for advertising",
          "Private/Incognito mode only hides activity from other people using your device — not from websites",
          "Block trackers using browser privacy settings or extensions like uBlock Origin"
        ],
        infoBox: {
          type: "fact",
          content: "Private/Incognito mode does NOT hide your browsing from your school, employer, or internet service provider. It only stops your browser saving a local history on your device."
        }
      }
    ],
    exercise: {
      type: "UrlChecker",
      title: "Safe or Suspicious?",
      description: "For each URL below, decide whether it looks safe or suspicious. Think about the protocol, domain name, and anything that seems off.",
      urls: [
        { url: "https://www.bbc.co.uk/news/uk", safe: true, explanation: "This is BBC's official website. HTTPS, correct domain (bbc.co.uk), and a normal path (/news/uk). All looks legitimate." },
        { url: "https://paypa1.com/secure-login", safe: false, explanation: "'paypa1.com' uses a '1' (number one) instead of 'l' — this is typosquatting. The real PayPal is paypal.com. This fake site would steal your login." },
        { url: "https://www.amazon.co.uk/s?k=headphones", safe: true, explanation: "This is Amazon's legitimate UK website with a search query. HTTPS, correct domain, normal URL structure." },
        { url: "http://free-iphone16.win/claim-now", safe: false, explanation: "Multiple red flags: HTTP (not HTTPS), suspicious .win domain, and 'free iPhone' offers are essentially always scams. Never click." },
        { url: "https://www.gov.uk/apply-for-passport", safe: true, explanation: "This is the UK government's official website. gov.uk domains are exclusively used by official UK government bodies. Completely safe." },
        { url: "https://netflix-billing-update.info/login", safe: false, explanation: "Netflix's real site is netflix.com, not 'netflix-billing-update.info'. Scammers put brand names inside fake domain names to fool people at a glance." }
      ]
    },
    quiz: [
      {
        id: 1,
        question: "What does HTTPS tell you about a website?",
        options: [
          "The website is legitimate and trustworthy",
          "Your connection to the website is encrypted",
          "The website has been verified by the government",
          "The website cannot contain malware"
        ],
        correct: 1,
        explanation: "HTTPS means your connection to the site is encrypted — no one snooping on the network can read the data. It does NOT mean the site is trustworthy or legitimate."
      },
      {
        id: 2,
        question: "Which URL looks suspicious?",
        options: [
          "https://www.bbc.co.uk/news",
          "https://www.amazon.co.uk/checkout",
          "https://paypa1.com/login",
          "https://www.gov.uk/apply"
        ],
        correct: 2,
        explanation: "'paypa1.com' uses the number 1 instead of the letter l — classic typosquatting. Always inspect the core domain very carefully before entering any details."
      },
      {
        id: 3,
        question: "Where is the safest place to download new software?",
        options: [
          "A link in an email",
          "A third-party download site",
          "A pop-up advertisement",
          "The official developer's website or trusted app store"
        ],
        correct: 3,
        explanation: "Only download from official sources — the developer's own website or official stores like Apple App Store, Google Play, or Microsoft Store. Third-party sites often bundle malware."
      },
      {
        id: 4,
        question: "Why is using public Wi-Fi risky?",
        options: [
          "It's usually too slow to do anything useful",
          "It uses more battery than mobile data",
          "Other users on the network may be able to intercept unencrypted traffic",
          "Websites display differently on public networks"
        ],
        correct: 2,
        explanation: "Open public Wi-Fi networks can allow others to intercept unencrypted traffic. Attackers can also set up fake hotspots. Using HTTPS and a VPN reduces this risk."
      },
      {
        id: 5,
        question: "What does private browsing (Incognito) mode actually protect you from?",
        options: [
          "Being tracked by websites you visit",
          "Your school or employer seeing your activity",
          "Your browsing history being saved on your device",
          "Malware infecting your computer"
        ],
        correct: 2,
        explanation: "Private browsing only prevents your browser from saving history, cookies, and form data on your local device. Websites, your ISP, school, and employer can still see your activity."
      },
      {
        id: 6,
        question: "You see a website offering popular paid software for free. What should you think?",
        options: [
          "Download it — free software is legal if it's for personal use",
          "It's fine if the site uses HTTPS",
          "This is likely pirated software that may contain malware",
          "It must be official if it shows the real software's logo"
        ],
        correct: 2,
        explanation: "Free cracked software almost always contains malware. Attackers hide malicious code inside pirated games, apps and software. You pay with your data or your computer's security."
      }
    ]
  },
  {
    id: 5,
    title: "Malware & Cyber Threats",
    subtitle: "Know your enemy — and how to defend against it",
    duration: "20 min",
    icon: "🦠",
    gradient: "from-orange-800 to-amber-950",
    accentColor: "orange",
    heroImage: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    sections: [
      {
        id: "s5-1",
        heading: "What is Malware?",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "What is Malware?",
        paragraphs: [
          "Malware is short for 'malicious software' — any program or code designed to harm, disrupt, steal from, or gain unauthorised access to a computer system. It's an umbrella term covering many different types of threats, each with different methods and goals.",
          "Malware is big business. Cybercrime gangs operate like professional companies, with developers, support staff, and even customer service (for ransomware victims who pay). The global cost of cybercrime is estimated at trillions of pounds per year — more than the GDP of most countries.",
          "Not all malware is immediately obvious. Some runs silently in the background for months or years, collecting data or waiting to be activated. The biggest danger is the malware you don't know is there."
        ],
        keyPoints: [
          "Malware = any software designed to harm, steal from, or disrupt systems",
          "Cybercrime is a multi-trillion pound global industry with professional criminal organisations",
          "Some malware runs silently for months before being activated"
        ],
        infoBox: {
          type: "fact",
          content: "WannaCry, a ransomware attack in 2017, infected over 200,000 computers across 150 countries in a single day — including many NHS hospitals in the UK, forcing cancellations of thousands of appointments and operations."
        }
      },
      {
        id: "s5-2",
        heading: "Types of Malware",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "Types of Malware",
        paragraphs: [
          "A virus is a program that attaches itself to legitimate files and spreads when those files are shared or run. Like a biological virus, it requires a 'host' — an infected file or program — to travel. Viruses can corrupt files, steal data, or cause other damage.",
          "A worm is similar to a virus but doesn't need a host file — it can spread independently across networks, copying itself from machine to machine without any human action required. Worms can clog entire networks and download other malware. A trojan (Trojan horse) appears to be legitimate software but contains hidden malicious code. You download what you think is a game or useful app, and it secretly installs backdoors or steals your data.",
          "Ransomware encrypts all your files and demands payment (usually in cryptocurrency) to restore them. Victims include hospitals, schools, councils, and ordinary individuals. Spyware secretly monitors your activity — recording keystrokes to capture passwords, taking screenshots, or watching through your webcam. Adware displays unwanted advertisements and may redirect your browser. A botnet recruits your computer as part of a network of infected devices controlled by attackers."
        ],
        keyPoints: [
          "Virus: needs a host file to spread",
          "Worm: spreads across networks automatically with no human action",
          "Trojan: disguised as legitimate software",
          "Ransomware: encrypts your files and demands payment",
          "Spyware: secretly monitors your activity"
        ],
        infoBox: {
          type: "warning",
          content: "If you're ever hit by ransomware: do NOT pay the ransom (it funds criminals and doesn't guarantee recovery). Report to Action Fraud, restore from your most recent backup, and contact a cybersecurity professional."
        }
      },
      {
        id: "s5-3",
        heading: "How Malware Spreads",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "How Malware Spreads",
        paragraphs: [
          "Malware needs to get onto your device somehow. The most common vectors are: email attachments (a classic — opening a malicious Word document, PDF or ZIP file); malicious links (clicking a link in an email or message that downloads malware); drive-by downloads (visiting a compromised or malicious website that silently installs malware without you clicking anything); and infected software downloads (the 'cracked game' that comes with a bonus you didn't ask for).",
          "Physical media is still a real risk. Finding a USB drive and plugging it in — especially one dropped in a car park or school corridor — is exactly how corporate networks have been compromised. Attackers leave infected USB drives in places where curious people will find them. This technique has a name: 'USB baiting'.",
          "Software vulnerabilities (known as bugs) in operating systems, browsers, and applications can be exploited to install malware without any action from you. This is why keeping software updated is so critical — updates often include 'patches' that close these security holes before attackers can exploit them."
        ],
        keyPoints: [
          "Main spread vectors: email attachments, malicious links, infected downloads, and websites",
          "Never plug in a USB drive you found — attackers deliberately leave them as bait",
          "Unpatched software vulnerabilities can allow malware to install with no user action"
        ],
        infoBox: {
          type: "warning",
          content: "Never plug in a USB drive you've found — this is a well-documented attack technique called 'USB baiting'. In experiments, 45% of people who found a dropped USB drive in a car park plugged it in. Hand it to a member of staff instead."
        }
      },
      {
        id: "s5-4",
        heading: "Staying Protected",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "Staying Protected",
        paragraphs: [
          "Keep everything updated. This is arguably the single most important protection against malware. Software updates frequently include security patches that close vulnerabilities. Enable automatic updates on your operating system, browser, and apps — or check for updates regularly.",
          "Use reputable antivirus software. Windows 11 includes Windows Defender (Microsoft Defender Antivirus) built in, which is good enough for most users. On other platforms, consider reputable paid or free options. Antivirus is not a substitute for careful behaviour — it's a safety net, not a guarantee.",
          "Back up your data regularly to a location that's not permanently connected to your computer (an external hard drive kept disconnected, or cloud storage). This protects you against ransomware — if your files are encrypted, you can restore from backup. Think of backups as insurance: you don't need them until you do, and then you really need them."
        ],
        keyPoints: [
          "Enable automatic updates — patches close the vulnerabilities malware exploits",
          "Use antivirus software (Windows Defender is included in Windows 11 for free)",
          "Back up your data — your only real defence against ransomware"
        ],
        infoBox: {
          type: "tip",
          content: "Follow the 3-2-1 backup rule: keep 3 copies of important data, on 2 different media, with 1 offsite (cloud or separate location). If ransomware hits, you can restore from backup rather than paying the ransom."
        },
        deeperLearning: {
          title: "Zero-Day Vulnerabilities",
          content: "A 'zero-day' is a software vulnerability that the developer doesn't know about yet — so there's no patch available. Attackers who discover zero-days can exploit them freely until they're discovered and fixed. These are extremely valuable and are sold on underground markets for thousands of pounds. Software companies pay 'bug bounties' to researchers who find and responsibly disclose them first.",
          link: "https://www.ncsc.gov.uk/information/what-is-a-vulnerability"
        }
      }
    ],
    exercise: {
      type: "MalwareSorter",
      title: "Identify the Malware Type",
      description: "Read each description and select which type of malware it describes. There are five malware types to identify.",
      items: [
        { id: 1, description: "Infects files and spreads when those infected files are shared or executed by another user", correct: "Virus", options: ["Virus", "Worm", "Trojan", "Ransomware", "Spyware"] },
        { id: 2, description: "Spreads automatically across networks from computer to computer, without needing a host file or human action", correct: "Worm", options: ["Virus", "Worm", "Trojan", "Ransomware", "Spyware"] },
        { id: 3, description: "Disguises itself as a legitimate, useful application — but secretly installs malicious code once run", correct: "Trojan", options: ["Virus", "Worm", "Trojan", "Ransomware", "Spyware"] },
        { id: 4, description: "Encrypts all your files and demands payment in cryptocurrency to restore access to them", correct: "Ransomware", options: ["Virus", "Worm", "Trojan", "Ransomware", "Spyware"] },
        { id: 5, description: "Secretly monitors your computer activity, recording keystrokes and screenshots to steal passwords and personal information", correct: "Spyware", options: ["Virus", "Worm", "Trojan", "Ransomware", "Spyware"] }
      ]
    },
    quiz: [
      {
        id: 1,
        question: "What is the key difference between a virus and a worm?",
        options: [
          "Viruses are more dangerous than worms",
          "A worm spreads across networks automatically; a virus needs a host file",
          "Worms only affect mobile devices",
          "There is no difference — they are the same thing"
        ],
        correct: 1,
        explanation: "A virus requires a host file to spread (infected documents or programs). A worm is self-replicating and spreads automatically across networks without needing any human action."
      },
      {
        id: 2,
        question: "What does ransomware do?",
        options: [
          "Displays unwanted advertisements",
          "Records your keystrokes to steal passwords",
          "Encrypts your files and demands payment to restore them",
          "Gives attackers remote access to your computer"
        ],
        correct: 2,
        explanation: "Ransomware encrypts your files so you can't access them, then demands payment (usually in cryptocurrency) for the decryption key. Paying is not recommended as it funds criminals and doesn't guarantee recovery."
      },
      {
        id: 3,
        question: "Why are software updates important for security?",
        options: [
          "They add new features to the software",
          "They make the software run faster",
          "They patch security vulnerabilities that attackers could exploit",
          "They reduce the amount of storage space software uses"
        ],
        correct: 2,
        explanation: "Software updates frequently contain security patches — fixes for vulnerabilities (bugs) that attackers could exploit to install malware or gain access to your system."
      },
      {
        id: 4,
        question: "You find a USB drive in the school corridor. What should you do?",
        options: [
          "Plug it into your computer to see what's on it",
          "Take it home and try it on your home computer",
          "Hand it to a teacher or reception without plugging it in anywhere",
          "Throw it away — it's probably just lost"
        ],
        correct: 2,
        explanation: "Attackers deliberately leave infected USB drives in public places — this is called 'USB baiting'. Plugging in a found USB could silently install malware. Hand it to staff without plugging it in."
      },
      {
        id: 5,
        question: "What is a Trojan horse in cybersecurity?",
        options: [
          "A very complex encryption algorithm",
          "A type of network firewall",
          "Malware disguised as legitimate, useful software",
          "A secure communications protocol"
        ],
        correct: 2,
        explanation: "Like the mythical wooden horse, a Trojan hides malicious code inside something that appears legitimate — a game, app, or utility. You install it thinking it's helpful, but it carries hidden malware."
      },
      {
        id: 6,
        question: "What is the best protection against ransomware destroying your data?",
        options: [
          "Having antivirus software installed",
          "Paying the ransom quickly before the deadline",
          "Having regular, current backups stored separately from your main computer",
          "Using a strong password on your computer"
        ],
        correct: 2,
        explanation: "Regular backups are your best protection against ransomware. If your files are encrypted, you can restore from backup without paying. Keep backups separate from your main device (cloud or disconnected external drive)."
      }
    ]
  },
  {
    id: 6,
    title: "Your Digital Footprint",
    subtitle: "Understand what you leave behind online — and how to control it",
    duration: "25 min",
    icon: "👣",
    gradient: "from-teal-800 to-cyan-950",
    accentColor: "teal",
    heroImage: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80",
    sections: [
      {
        id: "s6-1",
        heading: "What is a Digital Footprint?",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "What is a Digital Footprint?",
        paragraphs: [
          "Every time you use the internet, you leave traces. Your digital footprint is the collection of data that exists online as a result of your activity. It includes everything you've posted, shared, liked, searched for, purchased, and signed up to — and much more that you may not have chosen to share.",
          "There are two types: your active footprint consists of information you deliberately post online — social media updates, comments, photos, emails, and online profiles. Your passive footprint is data collected about you without you directly providing it — websites recording your IP address, apps tracking your location, advertisers monitoring which articles you read and for how long.",
          "The most important thing to understand about your digital footprint is its permanence. Even if you delete a post, it may have already been screenshotted, shared, cached by Google, archived by the Wayback Machine, or stored on the platform's servers. 'Deleted' on the internet often means 'deleted from your view', not 'gone forever'."
        ],
        keyPoints: [
          "Active footprint: what you deliberately post; Passive footprint: data collected about you",
          "Deleted content is not necessarily gone — it may be cached, archived or screenshotted",
          "Your footprint can affect college applications, job offers, and personal safety"
        ],
        infoBox: {
          type: "warning",
          content: "Before posting anything online, ask yourself: 'Would I be comfortable if my parents, my future employer, and a complete stranger all saw this?' If the answer is no — don't post it."
        }
      },
      {
        id: "s6-2",
        heading: "Your Personal Data",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "Your Personal Data",
        paragraphs: [
          "Personal data is any information that can identify you directly or indirectly — your name, email address, phone number, IP address, location data, photos, biometric data (fingerprints, face recognition), and even your browsing habits combined with other data. Under UK law, personal data is protected by the UK General Data Protection Regulation (UK GDPR).",
          "UK GDPR gives you important rights: the right to be informed about how your data is used; the right to access data held about you; the right to have your data corrected; the right to have your data deleted (the 'right to be forgotten'); and the right to object to your data being processed. These rights apply to most organisations that hold your data.",
          "The information you share online can be used in ways you might not expect. Social media platforms use it for highly targeted advertising. Data brokers compile profiles and sell them. Employers and universities search for candidates online before interviews. Your data is genuinely valuable — treat it as such."
        ],
        keyPoints: [
          "Personal data = any info that can identify you, directly or indirectly",
          "UK GDPR gives you rights: access, correction, deletion, and objection",
          "You can request deletion of your data from organisations under UK GDPR"
        ],
        infoBox: {
          type: "fact",
          content: "Under UK GDPR, you can contact any organisation holding your data and request all the information they have on you — this is called a Subject Access Request (SAR). They must respond within one month, free of charge."
        },
        deeperLearning: {
          title: "The ICO — Information Commissioner's Office",
          content: "The ICO is the UK's data protection regulator. If you believe an organisation is misusing your personal data, you can complain to the ICO at ico.org.uk. They can investigate, issue fines (up to £17.5 million or 4% of global turnover for serious breaches), and order organisations to change their practices.",
          link: "https://ico.org.uk/your-data-matters/"
        }
      },
      {
        id: "s6-3",
        heading: "Social Media and Privacy",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "Social Media and Privacy",
        paragraphs: [
          "Social media privacy settings are your first line of defence, but they have limitations. Most platforms default to sharing more than necessary — check your settings and change who can see your posts, your friends list, your location, and your profile information. Set posts to 'friends only' as a minimum. Regularly audit which apps have access to your social media accounts and remove ones you don't use.",
          "What NOT to share publicly: your home address or specific location; your school name and daily schedule; your mobile number or email address; passport or ID information; financial information; information about when you'll be away from home; your relationship status or family details that could be used to manipulate you.",
          "The 'grandparent test': before posting, imagine your grandparent seeing it. If it would embarrass you, upset them, or cause concern — don't post it. Similarly, the 'headline test': if the content could appear as a negative news headline, it's not worth posting."
        ],
        keyPoints: [
          "Check and tighten your social media privacy settings — platforms default to oversharing",
          "Never share location, phone number, school name, or home address publicly",
          "Regularly audit which apps have access to your accounts"
        ],
        infoBox: {
          type: "tip",
          content: "Go to your privacy settings on Instagram, Snapchat, and TikTok right now. Make sure your account is set to private, location sharing is off, and you can see who has access to your data. Most apps have these settings buried — it takes two minutes but is worth it."
        }
      },
      {
        id: "s6-4",
        heading: "Permanent Records and Consequences",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "Permanent Records and Consequences",
        paragraphs: [
          "What you post online can have real-world consequences — sometimes years later. Universities and employers increasingly search for candidates online before offers are made. Content that seems funny or edgy at 14 might look very different at 18 when you're applying to sixth form, college, or a job. The internet has a long memory.",
          "Sharing inappropriate content about others — especially intimate images — can be illegal. In the UK, sharing intimate images without consent (commonly called 'revenge porn') carries up to two years in prison. Cyberbullying, harassment, and making threats online are also criminal offences. 'It's just the internet' is not a legal defence.",
          "Think about what you share, what you're tagged in by others, and what information about you is publicly searchable. You can search your own name periodically to see what appears — and request removal of content that's inaccurate or harmful."
        ],
        keyPoints: [
          "Employers and universities search candidates online — your digital footprint matters",
          "Sharing intimate images without consent is illegal and carries up to 2 years in prison",
          "You can search your own name and request removal of harmful content"
        ],
        infoBox: {
          type: "warning",
          content: "In the UK, sharing someone's intimate photos without their consent carries a prison sentence of up to two years. Cyberbullying, online harassment, and making threats online are also criminal offences, even if done 'anonymously'."
        }
      }
    ],
    exercise: {
      type: "SocialPost",
      title: "Spot the Overshare",
      description: "This is a social media post made by someone your age. Click on everything they should NOT have shared publicly. Find all 5 real issues — but be careful, not everything that looks personal is actually a risk.",
      post: {
        username: "TaraJones_16",
        handle: "@tara_j16",
        avatar: "TJ",
        time: "2 hours ago",
        segments: [
          { id: "school", text: "Just got home from St Michael's Academy! 🏫 " },
          { id: "year-group", text: "Year 11 is SO exhausting rn 😩 " },
          { id: "location-time", text: "Going to Westfield Shopping Centre this Saturday at 2pm " },
          { id: "friend", text: "with my bestie @EmilySmith123 " },
          { id: "neutral1", text: "if anyone wants to join! 🛍️ " },
          { id: "tv-show", text: "Been hooked on Stranger Things lately 📺 " },
          { id: "phone", text: "My number is 07700 900123 📱 " },
          { id: "birthday", text: "I turn 17 next month btw 🎂 " },
          { id: "home-alone", text: "Currently home alone until 6pm tonight 🏠" }
        ],
        issues: [
          { id: "school", label: "School name", explanation: "Sharing your school name publicly tells strangers exactly where you are for 6 hours every weekday and identifies your local area. Combine this with other details and someone could find you." },
          { id: "location-time", label: "Specific location and time", explanation: "Announcing exactly where you'll be and when gives strangers the opportunity to approach you at a specific place and time. Never publicise future plans to unknown audiences." },
          { id: "friend", label: "Friend's username", explanation: "Tagging your friend pulls them into a public post they may not have agreed to. It also exposes their account to anyone who sees this post, including strangers." },
          { id: "phone", label: "Phone number", explanation: "Never post your phone number publicly. It can be used for harassment, spam, SIM-swap attacks, and tracking your identity across services." },
          { id: "home-alone", label: "Home alone status", explanation: "Announcing you're home alone tells potential intruders you're alone and vulnerable. Combined with your school (and therefore neighbourhood), this is genuinely dangerous information." }
        ],
        decoys: [
          { id: "year-group", label: "School year group", explanation: "Mentioning 'Year 11' sounds like school information, but it is far too vague to be a risk on its own — there are hundreds of thousands of Year 11 students across the UK. The real overshare is naming your specific school." },
          { id: "tv-show", label: "TV show preference", explanation: "Sharing what you enjoy watching is completely harmless — it's personal taste, not identifying information. Oversharing means revealing your location, contact details, and daily routines, not your entertainment choices." },
          { id: "birthday", label: "Upcoming birthday / age", explanation: "Sharing your age or that a birthday is coming up is not a risk — it doesn't reveal where you live or your daily routine, and cannot be used to locate or target you. Age alone is not sensitive personal information." }
        ]
      }
    },
    quiz: [
      {
        id: 1,
        question: "What is a 'digital footprint'?",
        options: [
          "The storage space your files take up on a hard drive",
          "The trail of data that exists online as a result of your internet activity",
          "Your computer's unique IP address",
          "The number of accounts you have online"
        ],
        correct: 1,
        explanation: "Your digital footprint is all the data that exists online as a result of your activity — posts, searches, purchases, likes, and data passively collected about you."
      },
      {
        id: 2,
        question: "What is a 'passive' digital footprint?",
        options: [
          "Content you deliberately post on social media",
          "Information you choose to give when signing up to websites",
          "Data collected about you without you directly providing it, like location tracking",
          "Information on accounts you've deleted"
        ],
        correct: 2,
        explanation: "Your passive digital footprint is data collected about you without you directly providing it — IP addresses, location data from apps, browsing habits tracked by advertisers, etc."
      },
      {
        id: 3,
        question: "Which of the following counts as personal data under UK GDPR?",
        options: [
          "A company's registered office address",
          "The current weather in London",
          "Your mobile phone number",
          "A football team's match results"
        ],
        correct: 2,
        explanation: "Your mobile phone number is personal data under UK GDPR — it can identify you. Company addresses and weather are public, non-personal information."
      },
      {
        id: 4,
        question: "Under UK GDPR, which right do you have regarding your personal data?",
        options: [
          "The right to access other people's personal data",
          "The right to request that an organisation delete your personal data",
          "The right to receive unlimited online storage",
          "The right to anonymous internet access"
        ],
        correct: 1,
        explanation: "Under UK GDPR, you have the 'right to erasure' (right to be forgotten) — you can request that organisations delete your personal data in many circumstances. They must respond within one month."
      },
      {
        id: 5,
        question: "Which is MOST risky to share publicly on social media?",
        options: [
          "Your favourite music artist",
          "A photo of your lunch",
          "Your daily school schedule and home neighbourhood",
          "Your opinion on a film you've watched"
        ],
        correct: 2,
        explanation: "Sharing your routine and location publicly allows strangers to know where you'll be and when. Combined with other information, this creates a safety risk."
      },
      {
        id: 6,
        question: "You post a photo on social media then immediately delete it. What is true?",
        options: [
          "It's completely gone and no one can see it",
          "It stays on the platform's servers for 24 hours only",
          "It may have been screenshotted, shared, or cached before you deleted it",
          "Only people who saw it before deletion can share it"
        ],
        correct: 2,
        explanation: "Deletion on social media removes it from your view, but it may already have been screenshotted, shared, or cached. Some platforms also retain data on their servers after deletion."
      },
      {
        id: 7,
        question: "In the UK, sharing someone's intimate images without their consent is:",
        options: [
          "Legal if it happened a long time ago",
          "Legal if you claim it was a joke",
          "A criminal offence carrying up to two years in prison",
          "Only illegal if the victim is under 18"
        ],
        correct: 2,
        explanation: "Sharing intimate images without consent is a criminal offence in England and Wales, carrying up to two years in prison. The Online Safety Act has strengthened these protections further."
      }
    ]
  },
  {
    id: 7,
    title: "If Something Goes Wrong",
    subtitle: "Responding to cyber incidents and building good habits",
    duration: "15 min",
    icon: "🚨",
    gradient: "from-indigo-800 to-slate-950",
    accentColor: "indigo",
    heroImage: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80",
    sections: [
      {
        id: "s7-1",
        heading: "Signs You've Been Compromised",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "Signs You've Been Compromised",
        paragraphs: [
          "Cyber incidents don't always announce themselves. Sometimes the first sign is obvious — you're locked out of your account, your friends receive strange messages from you, or your computer starts behaving strangely. But often, compromise is subtle and goes unnoticed for weeks or months.",
          "Signs that an account may have been compromised: you can't log in (attacker has changed your password); your contacts receive emails or messages you didn't send; you see emails in your Sent folder you didn't write; your account settings, profile picture, or linked email has changed; you receive login alerts from unexpected locations; or you notice purchases or posts you didn't make.",
          "Signs that your device may be compromised: it runs noticeably slower than usual; the battery drains faster than before; applications open or close without you doing anything; your internet connection is slower; or you see pop-ups, browser redirects, or new toolbars you didn't install."
        ],
        keyPoints: [
          "Account signs: unexpected login alerts, messages sent by 'you', changed settings",
          "Device signs: slower performance, faster battery drain, unexpected pop-ups",
          "The earlier you notice and respond, the less damage can be done"
        ],
        infoBox: {
          type: "tip",
          content: "Set up login alerts on all important accounts (email, social media, gaming). Most platforms offer email or push notifications for new logins — it's one of the fastest ways to detect if someone else has accessed your account."
        }
      },
      {
        id: "s7-2",
        heading: "Immediate Steps",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "Immediate Steps",
        paragraphs: [
          "If you believe an account has been compromised, act quickly but methodically. First: change the password, and do this from a different, trusted device if possible (in case your primary device is compromised). Use a strong, unique password you haven't used before. If you can't log in because the attacker has changed your password, use the 'Forgot Password' option — which is why protecting your email account is so critical.",
          "Second: check for reused passwords. If you've used the same password on multiple sites, change those accounts too — immediately. Third: enable 2FA on the affected account and any others where you haven't already. Fourth: check the account settings for any changes the attacker may have made — forwarding rules on email, linked devices, trusted apps, backup codes.",
          "If a device may be compromised: run a full scan with your antivirus software. If you suspect serious compromise (keylogger, remote access trojan), consider restoring the device from a clean backup or seeking professional help. Do not use the compromised device for sensitive activities (banking, email) until it has been checked."
        ],
        keyPoints: [
          "Change compromised passwords immediately — from a trusted device",
          "Check all accounts that share the same password",
          "Enable 2FA, check account settings for attacker changes",
          "Run antivirus scan on any potentially compromised device"
        ],
        infoBox: {
          type: "warning",
          content: "After changing your email password, check your email settings for forwarding rules the attacker may have set up. If an attacker set your email to forward copies to them, they'll keep receiving your messages even after you change the password."
        }
      },
      {
        id: "s7-3",
        heading: "Who to Tell",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "Who to Tell",
        paragraphs: [
          "You should not deal with a cyber incident alone, especially if you're under 18. Tell a parent or trusted adult as soon as you suspect something is wrong. They can help you work through the steps, contact organisations, and decide whether further action is needed. There's no shame in being targeted — these attacks are professionally designed to fool people.",
          "If financial information has been compromised (bank card details, online shopping accounts), your bank's fraud team needs to be contacted immediately. Banks have 24/7 fraud lines and can freeze cards and investigate transactions. Don't wait — time matters in financial fraud.",
          "For online child safety concerns — including grooming, exploitation, sexual abuse material, or inappropriate contact from adults — contact CEOP (Child Exploitation and Online Protection). CEOP is part of the National Crime Agency and has a dedicated reporting button at ceop.police.uk."
        ],
        keyPoints: [
          "Tell a trusted adult — a parent or teacher — as soon as you suspect anything",
          "Contact your bank immediately if financial details were compromised",
          "CEOP (ceop.police.uk) handles online child safety concerns",
          "Don't be embarrassed — these attacks target and fool everyone"
        ],
        infoBox: {
          type: "fact",
          content: "CEOP (Child Exploitation and Online Protection) is part of the National Crime Agency. If you've been contacted in a concerning way online, or seen harmful content, you can report directly at ceop.police.uk — it's confidential and designed for young people."
        }
      },
      {
        id: "s7-4",
        heading: "Digital Hygiene and Looking Forward",
        video: "placeholder.mp4",
        videoSub: "",
        videoTitle: "Digital Hygiene and Looking Forward",
        paragraphs: [
          "Cybersecurity isn't a one-time action — it's an ongoing set of habits, just like personal hygiene. Good digital hygiene means regularly reviewing and maintaining your security: updating software and apps; checking account login history; reviewing which apps have access to your accounts; checking privacy settings; and backing up important data.",
          "Set yourself reminders every few months to check in: Have any of my passwords appeared in a data breach? (Check haveibeenpwned.com) Are my important accounts using 2FA? Are my social media privacy settings still appropriate? Are all my devices and apps up to date? Have I backed up my important photos and documents recently?",
          "Finally, share what you've learned. People close to you — friends, family members — may not know about these risks. A quiet word about phishing, strong passwords, or 2FA could protect someone important to you. Cybersecurity awareness spreads through communities the same way threats do — one person at a time."
        ],
        keyPoints: [
          "Good digital hygiene is ongoing, not a one-time fix",
          "Regular check-ins: breached passwords, 2FA status, privacy settings, updates, backups",
          "Share what you've learned — your awareness protects the people around you too"
        ],
        infoBox: {
          type: "tip",
          content: "Check haveibeenpwned.com to see if your email address has appeared in a known data breach. If it has, the site shows which services were breached — change those passwords immediately if you haven't already."
        },
        deeperLearning: {
          title: "Action Fraud — Reporting Cybercrime in the UK",
          content: "Action Fraud is the UK's national reporting centre for fraud and cybercrime. Report online at actionfraud.police.uk or call 0300 123 2040. Reports are assessed by the National Fraud Intelligence Bureau and help police identify and investigate criminal patterns. Even if your incident seems small, reporting helps build a picture of criminal activity.",
          link: "https://www.actionfraud.police.uk"
        }
      }
    ],
    exercise: {
      type: "ScenarioResponse",
      title: "What Would You Do?",
      description: "Work through this real-world scenario step by step. At each stage, choose the best course of action.",
      scenario: {
        setup: "You wake up to several messages from friends asking why you sent them a strange link by email last night — but you didn't send anything. Your email account may have been compromised.",
        steps: [
          {
            id: 1,
            question: "What should you do FIRST?",
            options: [
              { text: "Post a warning on social media to let everyone know", correct: false, feedback: "Posting publicly doesn't secure your account and could spread panic without helping. Secure your account first, then communicate directly with those affected." },
              { text: "Change your email password immediately, from a trusted device", correct: true, feedback: "Correct! Your first priority is regaining control of your account. Use a strong, unique new password and do it from a trusted device in case your usual one is compromised." },
              { text: "Ignore it — it's probably just a technical glitch", correct: false, feedback: "Ignoring it gives attackers more time to use your account to spread malware or scam your contacts. Always take unexpected account activity seriously." },
              { text: "Delete your email account entirely", correct: false, feedback: "Deleting the account doesn't help — the damage may already be done, and you'd lose all your emails and contacts. Securing and recovering the account is the right approach." }
            ]
          },
          {
            id: 2,
            question: "Now your email is secured. What else should you check?",
            options: [
              { text: "Nothing — changing the password was enough", correct: false, feedback: "Not quite. Attackers may have used your email to reset passwords on other services, or you may have reused the same password elsewhere — those accounts could be compromised too." },
              { text: "Whether you've used the same password on other sites, and change those too", correct: true, feedback: "Exactly right. Password reuse means one breach can expose many accounts. Change all accounts that share the same password and enable 2FA on all of them." },
              { text: "Whether your friends are angry about the messages", correct: false, feedback: "Apologising to friends is considerate, but it's not the priority right now. Secure your accounts first — then let people know what happened and that it's resolved." },
              { text: "Go to sleep and deal with it tomorrow", correct: false, feedback: "Every hour of delay gives attackers more opportunity. If they still have access, they could be reading your emails, resetting your other passwords, and accessing more accounts." }
            ]
          },
          {
            id: 3,
            question: "Who should you tell about this?",
            options: [
              { text: "Nobody — it's embarrassing and not a big deal", correct: false, feedback: "It's not embarrassing — these attacks target everyone and are designed by professionals to fool people. A trusted adult can help you check for further damage and decide if more steps are needed." },
              { text: "A parent or trusted adult as soon as possible", correct: true, feedback: "Correct. A trusted adult can help you check what else may be at risk, contact your bank if needed, and support you in reporting the incident if appropriate." },
              { text: "Only your best friend who is good with computers", correct: false, feedback: "A trusted adult is better placed to help — they can contact organisations, make decisions about reporting, and know the steps to take. Your friend's help doesn't replace that." },
              { text: "Post a detailed account on all your social media", correct: false, feedback: "Sharing details publicly could expose you to further targeting and isn't the right response. Direct, private communication with those affected and relevant authorities is better." }
            ]
          },
          {
            id: 4,
            question: "Should you report this to the authorities?",
            options: [
              { text: "No — it's too minor to bother anyone with", correct: false, feedback: "Even minor incidents should be reported. Action Fraud uses reports to identify criminal patterns and build cases against cybercriminal groups — your report could help protect others." },
              { text: "Yes — report to Action Fraud at actionfraud.police.uk", correct: true, feedback: "Correct! Action Fraud is the UK's national reporting centre for cybercrime. Online reports are fast, free, and help the National Fraud Intelligence Bureau investigate criminal activity." },
              { text: "Only if money was stolen from you", correct: false, feedback: "You should report all cybercrime, including account compromise. Financial theft is serious, but so are identity theft, account takeovers, and malware distribution — all reportable." },
              { text: "Yes — call 999 immediately", correct: false, feedback: "999 is for emergencies requiring immediate police or emergency service response. For cybercrime, use Action Fraud (actionfraud.police.uk or 0300 123 2040) or report to your local police." }
            ]
          }
        ]
      }
    },
    quiz: [
      {
        id: 1,
        question: "Which of the following might indicate your email account has been compromised?",
        options: [
          "You can still log in with your usual password",
          "Your internet is running slightly slower than normal",
          "Friends are receiving emails from your address that you didn't send",
          "Your computer is taking longer to start up"
        ],
        correct: 2,
        explanation: "Friends receiving messages from your address that you didn't send is a clear sign your account has been accessed. Slow startup is more likely to be a device issue than an account compromise."
      },
      {
        id: 2,
        question: "If your account is compromised, what should be your FIRST action?",
        options: [
          "Wait and see if anything bad actually happens",
          "Tell all your friends on social media",
          "Change your password immediately, ideally from a trusted different device",
          "Delete the account and start a new one"
        ],
        correct: 2,
        explanation: "Your first priority is regaining control of the account by changing the password. Use a trusted device in case your usual one is also compromised. Don't wait — time matters."
      },
      {
        id: 3,
        question: "Where do you report cybercrime in the UK?",
        options: [
          "Your local police station only",
          "Action Fraud at actionfraud.police.uk",
          "Trading Standards",
          "OFCOM"
        ],
        correct: 1,
        explanation: "Action Fraud (actionfraud.police.uk) is the UK's national reporting centre for fraud and cybercrime, run by the National Crime Agency. You can also call 0300 123 2040."
      },
      {
        id: 4,
        question: "CEOP is specifically designed to help with:",
        options: [
          "Financial fraud and banking scams",
          "Business cybersecurity incidents",
          "Online child safety, exploitation, and inappropriate contact",
          "Computer virus removal"
        ],
        correct: 2,
        explanation: "CEOP (Child Exploitation and Online Protection) is part of the National Crime Agency. They handle online child safety concerns — grooming, exploitation, harmful content, and inappropriate contact from adults."
      },
      {
        id: 5,
        question: "After changing a compromised email password, what important setting should you also check?",
        options: [
          "Your display name and profile picture",
          "Email forwarding rules the attacker may have added",
          "The font and display settings",
          "Your email storage usage"
        ],
        correct: 1,
        explanation: "Attackers often set up email forwarding rules so they continue receiving copies of your emails even after you change the password. Always check settings for changes after a compromise."
      },
      {
        id: 6,
        question: "Which of the following is good digital hygiene to practice regularly?",
        options: [
          "Using the same password for everything so you don't forget it",
          "Ignoring software update notifications to avoid interrupting your work",
          "Periodically checking haveibeenpwned.com to see if your email appeared in a breach",
          "Keeping your antivirus subscription lapsed to save money"
        ],
        correct: 2,
        explanation: "Regularly checking haveibeenpwned.com lets you know if your email has appeared in known data breaches. If it has, you should change the affected passwords immediately."
      }
    ]
  }
];

export const TOTAL_QUESTIONS = MODULES.reduce((sum, m) => sum + m.quiz.length, 0);

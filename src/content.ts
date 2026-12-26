/**
 * All of the site's wording lives in this file.
 *
 * Anything in [square brackets] is a placeholder. It shows up highlighted on
 * the site so it is easy to spot; replace the text, brackets included.
 *
 * Phone, email, address, Zelle details and personal photos are kept out of
 * GitHub: see details.ts.
 */
import { details } from './details.ts'

export const ministry = {
  name: 'Walk In The Light Ministries',
  legalName: 'Walk In The Light Ministries, LLC',
  pastor: 'Rev. Mitchell A. Magee Jr. Pastor',
  phone: details.phone,
  email: details.email,
}

/** The photo of two people on the About page. This describes it for visitors who can't see it. */
export const photoDescription = 'Two people in formal dress, smiling and standing side by side'

/** Where teaching and meetings take place. Used in the header, on the home page and in Maps links. */
export const location = {
  street: details.street,
  city: 'Bloomington, IL',
}

export const zelle = {
  /** The name people will see in Zelle before they confirm. */
  recipient: 'Walk In The Light Ministries LLC',
  /** The phone number or email enrolled with Zelle. */
  sendTo: details.zelleSendTo || '[Zelle phone or email]',
  qrImage: details.zelleQr,
  link: details.zelleLink,
}

export const verses = {
  /** The large vertical text on the home page. */
  side: { book: 'John', number: '3:16' },
  /** King James Version. */
  tagline: {
    text: 'Thy word is a lamp unto my feet, and a light unto my path.',
    ref: 'Psalm 119:105',
  },
}

/** The About box on the home page. Each entry is its own paragraph. */
export const aboutUs = [
  'Walk In The Light Ministries is a non-denominational organization that provides complimentary Biblical seminars for individuals seeking a deeper understanding of the Word of God.',
  'The purpose is to instruct in the Bible in an accessible manner that fosters understanding, including guidance on living daily life in a manner pleasing to God and lifting up the name of Jesus.',
]

export const about = {
  photo: details.pastorPhoto,
  couplePhoto: details.couplePhoto,
  /** Rev. Magee's personal statement, in his own words. The first sentence is set larger, beside his photo. */
  opening: 'As a preacher of the Gospel, I believe that Jesus Christ is the Savior of the world.',
  statement: [
    'From a love of Sunday school that began in childhood, my ministry has grown to include teaching men, women, and youth—in churches, Bible studies, and the Correctional Center in Bloomington, Illinois. Through seminars on rightly dividing God’s Word (2 Tim. 2:15), I focus on historical context, original-language meaning, and faithful, consistent teaching.',
    details.family || '[A few words about his family.]',
  ],
  closing: 'In His Service,',
  /** Words given a soft highlight wherever they appear in the statement. Capitals matter. */
  highlights: ['Gospel', 'Jesus Christ', 'Savior', 'God’s Word', 'His'],
  signature: 'Rev. Mitchell A. Magee, Jr., Pastor',
}

export const seminars = {
  intro: 'Complimentary Biblical seminars for anyone seeking a deeper understanding of the Word of God.',
  notice: 'Signups will open soon. Check back later for more information, or send an email with your interest.',
  series: [
    { name: '101–104', title: 'Lambs / Seekers', text: 'A warm welcome for those getting to know God, or wondering what comes next.' },
    { name: '201–204', title: 'Sheep / Growth', text: 'Unlock the Scriptures, discover your spiritual gifts, and keep growing in the Word.' },
    { name: '301–304', title: 'Fulfilling Your Purpose', text: 'Encouragement and tools to prepare you for your calling.' },
    { name: '401–404', title: 'Advancement', text: 'Deeper study for educators, young preachers, and anyone moved to share the Word.' },
    { name: 'Live', title: 'Live Seminars', text: 'In-person events with lectures, guest speakers, and time together.' },
  ],
}

export const faith = {
  intro:
    'The following is a résumé of what we believe and teach from the Holy Scriptures. This list is by no means complete, but we feel that it sums up our faith and our beliefs.',
  beliefs: [
    'We believe in the God of the Bible (Exodus 3:6-14)',
    'We believe the Holy Bible to be the Word of God. We believe in its History, Covenants, and Prophecy (II Timothy 3:16; II Peter 1:21).',
    'We believe in the Bible account of Creation (Genesis 1 & 2).',
    'We believe in Jesus Christ as the only begotten Son of God, the Word made flesh (John 1:14).',
    'We believe Jesus Christ died for us (Romans 5:8); also, that He was raised from the dead (Romans 6:4; Revelation 1:18).',
    'We believe in the atoning sacrifice of Jesus Christ on Calvary (Romans 5:11), not only for Israel, but for the sins of the world (1 John 2:2).',
    'We believe Jesus Christ ascended into Heaven (Mark 16:19; Hebrews 8:1).',
    'We believe in the literal return of Jesus Christ (Zechariah 14:4; Acts 1:9-14) when He shall take the Throne of David (Isaiah 9:6-7; Luke 1:32-33) and rule on earth for the prophetic thousand years known as the millennium (Revelation 20:4; Zechariah 14:9).',
    'We believe that "God so loved the world that He gave His only begotten Son, that whosoever believeth in Him should not perish, but have everlasting life" (John 3:16).',
    'We believe in the Holy Spirit and His mission (John 16:7-14; Acts 2).',
    'We believe salvation is by grace through faith, and it is the gift of God, and not of works (Ephesians 2:8-9). It must be preached (Romans 10:14), and it is necessary for all (Romans 3:23).',
    'We believe that water baptism is ordained of God for all who believe (Matthew 3:13-15; Romans 6:3-5; Acts 2:37-39).',
    'We believe in the ordinance of the communion as established by Jesus Christ (Matthew 26:26-29; 1 Corinthians 10:16).',
    "We believe in prayer, and whatever the immediate purpose, prayer should be that God's Will be done on earth (Matthew 6:10; I John 5:14-15). We must forgive to be forgiven (Matthew 6:14). The Holy Spirit will help us to pray (Romans 8:26-27). If we ask in faith and in the Name of Jesus Christ, He will hear (John 15:16; James 1:6-7).",
    'We believe that God chose out a special people unto Himself to be His servants, and those servants were to be the descendants of Abraham, Isaac, and Jacob, called "Israel" (Deuteronomy 7:6; Psalm 105:6; Isaiah 44:1-2).',
    "We believe the Bible, with God's law, statutes, and judgments, was given to Israel (Exodus 20; Psalm 147:19-20) and through Israel's prophets came the inspired Scriptures (II Timothy 3:16; II Peter 1:21).",
    "I believe civil law was given by God to Israel (Deuteronomy 4:1-2). The law was given for Israel's good (Deuteronomy 5:33). God commands us to obey civil law (Romans 13:1-7).",
    'We believe that one day out of seven is the Sabbath of the Lord (Exodus 20:10) and that Israel was to keep it (Deuteronomy 5:15) as a sign between Israel and the Lord (Exodus 31:16-17). We believe Jesus Christ became our Sabbath (Hebrews 4:8; Colossians 2:16-17). (Hebrews 4:9- There remains therefore a rest (Gr. Sabbatismos) for the people of God).',
    "We believe Israel was to be punished if God's laws for the nation were disregarded (Deuteronomy 28:15-68; Isaiah 42:24; Amos 3:2).",
    'We believe that the New Covenant was made with Israel (Jeremiah 31:31-34; Hebrews 8:8-12), which meant Israel was to become Christian, and that Jesus Christ confirmed that Covenant (Galatians 3:16-17; Romans 15:8).',
    "We believe that Israel was promised redemption (Psalm 130:7-8; Isaiah 52:3; Hosea 13:9-14); that Jesus Christ came to Israel (Matthew 10:6); that He was recognized as Israel's Redeemer (Galatians 4:5; Titus 2:14), and that His death and resurrection accomplished that redemption (Galatians 4:4-5; Hebrews 9:12).",
    'We believe that each individual, of Israel or not, must be born of water and of the Spirit to be a Christian (John 3:3-8; 1 Peter 1:23).',
    'We believe in an existing Satan, who is called the serpent (Genesis 3:1; Revelation 12:9), who has power with devils and men (Matthew 12:22; I Peter 5:8); who has a people who will not hear God (John 8:44-47), some of whom deceive people as "ministers of righteousness" (II Corinthians 11:13-15).',
    'We believe that Jesus Christ has broken the power of Satan (Hebrews 2:14) and His Name makes devils impotent against Christians (Luke 10:17).',
    'We believe that the Lord Jesus Christ along with His followers are at battle with Satan and his followers (Ephesians 6:11-19): And that Jesus Christ is the victor in this "battle" (Isaiah 28:21-22; 45:17-25; Ezekiel 38-39; Hosea 13-14; Joel 3:9-21; Micah 7:16-20; Zechariah 14:9; Malachi 4; Matthew 28:18; Luke 19:27; I Corinthians 15:24-28; Philippians 2:9-11; II Peter 3:7-13; Revelation 11:18; 15:4; 19:11-15 and others).',
    'We believe in the resurrection of the dead as prophesied (Job 19:25-27; Hosea 13:13-14; John 5:29); as proven (I Peter 1:3); as taught by the Scripture (Acts 24:14-15; I Corinthians 15:11-26) and that the resurrected will reign with Christ (II Timothy 2:11-12) forever (Revelation 22:1-5).',
    "We believe the seventh trumpet sounds after the tribulation (Matthew 24:29-31). Paul wrote his second letter to the Thessalonians because he knew the first had been misunderstood regarding Jesus Christ's second return. Paul then gives two signs that will be present when the Day of the Lord comes. Those signs are the apostasy and the man of lawlessness.",
  ],
}

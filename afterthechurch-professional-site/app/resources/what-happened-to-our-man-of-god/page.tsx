import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE_URL } from "@/lib/seo";

const title = "What happened to our ‘man of God?’";
const description = "A reflection on what it costs to hide your sexuality in church, and what happens when spiritual leaders exploit their power.";
const url = SITE_URL + "/resources/what-happened-to-our-man-of-god";
const image = "/images/what-happened-to-our-man-of-god.png";
const alt = "Three portraits arranged side by side on a black background";

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, type: "article", publishedTime: "2026-12-17", images: [{ url: SITE_URL + image, width: 2000, height: 1600, alt }] },
  twitter: { card: "summary_large_image", title, description, images: [SITE_URL + image] }
};

export default function ArticlePage() {
  return (
    <article data-full-article="yes" style={{ maxWidth: "74ch", margin: "0 auto", padding: "2rem 1.25rem 9rem", lineHeight: 1.75, fontSize: "1.08rem" }}>
      <Link href="/resources">Resources</Link>
      <h1 style={{margin:"1rem 0"}}>{title}</h1>
      <p>Opinion · <time dateTime="2026-12-17">17 December 2026</time> · 5 min read</p>
      <Image src={image} alt={alt} width={2000} height={1600} sizes="(max-width: 760px) 94vw, 720px"
        style={{ display: "block", width: "100%", height: "auto", margin: "1.5rem auto", borderRadius: 18 }} priority />
      <p>Recently, there has been controversy surrounding Nigerian pastor Bolaji Idowu, following allegations by a young man named Callistus Obinna that the two had been involved in an intimate relationship. Harvesters International Christian Centre has announced a review of the allegations.</p>
      <p>In Uganda, young men accused Pastor Robert Kayanja of sexual abuse. The claims are disputed. Nine people have themselves faced charges including fabricating evidence in connection with the allegations. Meanwhile, in Zimbabwe, Prophet Uebert Angel faces a charge of aggravated indecent assault following an allegation by a woman who had approached him seeking financial assistance.</p>
      <p>Of course, these are allegations. They are also very different claims. An intimate relationship between consenting adults is one thing. Sexual exploitation is another.</p>
      <p>I would argue that the presence of homosexuality amongst the clergy is somewhat unavoidable. And here is why.</p>
      <p>Consider a young man growing up in a society that frowns upon homosexuality. He comes to the realisation that he is attracted to other men. Understandably, being a Christian, he seeks deliverance from what he has been taught is an abomination before God.</p>
      <p>In his desperation to please God, he fasts more frequently, prays more fervently, studies his Bible more diligently and dedicates a considerable amount of his time to the work of the ministry.</p>
      <p>To the brethren, this is an exceptionally devoted young brother. To his pastor, he has all the makings of a great minister of the gospel. To himself, he is a young man desperately hoping that somewhere in his numerous acts of faith, God will remember him and grant him the desire of his heart… for him to stop being gay!</p>
      <p>Ten years later, he is ordained a pastor.</p>
      <p>Yet the very thing that brought him to church ten years ago is still there. What becomes of such a man?</p>
      <p>Whilst others speak freely about their families and loved ones, that newly ordained pastor cannot bring himself to mention his partner of over eight years for fear of losing his ordination. The experience contributes to his depression, and he eventually loses faith or dives deeper into a constant loop of self-denial, “falling to the flesh” and deeper self-loathing that he believes can only be fixed by “God’s love”.</p>
      <p>One can only imagine how many men and women have gone ahead to marry, have children and establish families in the hope that marriage would accomplish what years of prayer and fasting could not. And what becomes of the unsuspecting wife or husband who has spent years wondering why their spouse struggles to desire them?</p>
      <p>There is, however, a more sinister side to sexuality within the church…</p>
      <p>For the longest time, the choir has had the unfortunate reputation of being the department where sexual promiscuity abounds. Should you express interest in joining the choir, someone might jokingly advise you to be careful around the instrumentalists. But I dare say we have paid very little attention to what happens further up the hierarchy.</p>
      <p>In certain high-control churches, your relationship with a particular man of God can determine how far you go in ministry. An invitation to travel with him, an opportunity to preach on his platform or a recommendation to oversee a branch could change the entire trajectory of your life.</p>
      <p>What happens when sexual favours become a condition for accessing these opportunities?</p>
      <p>And should a young man find himself sexually exploited by a senior minister, how does he explain to a congregation that has spent years condemning homosexuality that another man has been having his way with him? The hypocrisy eats him from within.</p>
      <p>Whenever a prominent minister is caught in sexual misconduct, we are often reminded that the devil goes after the most anointed.</p>
      <p>Perhaps he does. But as Lord Acton put it, “Power tends to corrupt, and absolute power corrupts absolutely.”</p>
      <p>In his article <em>Sexual Sin in the Ministry</em>, Christian counsellor Harry Schaumburg recounts the experience of a pastor who, whilst having an extramarital affair and preaching against adultery, convinced himself that God was unbothered by his conduct because his church was growing.</p>
      <p>Think about that for a moment…</p>
      <p>How often have we used the prosperity of a ministry as evidence of God’s approval of the minister?</p>
      <p>In 2 Samuel 12, when Nathan confronted David concerning Bathsheba and Uriah, he told him a story about a wealthy man who, despite possessing numerous sheep and cattle, took the only lamb belonging to a poor man.</p>
      <p>David was greatly angered by the injustice and pronounced judgement upon the wealthy man.</p>
      <p>Then Nathan said unto David, <strong>“Thou art the man.”</strong></p>
      <p>I find it particularly interesting that David was still capable of recognising injustice in another man’s conduct whilst being oblivious to the gravity of his own. Perhaps some of us suffer from a similar predicament.</p>
      <p>We can recognise the wickedness of a schoolteacher who sexually exploits his students, a manager who demands sexual favours in exchange for a promotion, or a father who abuses his children. Yet when similar allegations are brought against our spiritual fathers, we suddenly become exceptionally knowledgeable about grace, forgiveness, human weakness and the devices of the devil.</p>
      <p>There is a considerable difference between a man who is gay and a man who sexually exploits another human being. A heterosexual pastor is just as capable of abusing his authority.</p>
      <p>But allow me to leave you with this thought.</p>
      <p>That young man who came to church ten years ago seeking deliverance may have genuinely loved God with all his heart. He may still love God today.</p>
      <p>Would you have loved him enough to allow him to tell you the truth about himself when he was an ordinary brother in your congregation?</p>
      <p>And if he eventually became your spiritual father, would you trust him?</p>
      <h2>Sources</h2>
      <ul>
        <li><a href="https://lifestyle.thecable.ng/bolaji-idowu-returns-to-lead-prayer-session-as-church-probes-online-allegations/">TheCable on Callistus Obinna’s allegation</a></li>
        <li><a href="https://guardian.ng/news/harvesters-begins-review-of-allegations-against-pastor-bolaji-idowu/">The Guardian Nigeria on the church’s review</a></li>
        <li><a href="https://www.monitor.co.ug/uganda/news/national/court-rejects-defence-bid-to-introduce-ubc-witness-in-kayanja-defamation-case-5621298">Daily Monitor on the court proceedings in Uganda</a></li>
        <li><a href="https://www.heraldonline.co.zw/uebert-angel-back-in-court/">The Herald on Uebert Angel’s court appearance</a></li>
        <li><a href="https://www.desiringgod.org/articles/sexual-sin-in-the-ministry">Harry Schaumburg, Sexual Sin in the Ministry</a></li>
        <li><a href="https://www.biblegateway.com/passage/?search=2%20Samuel%2012%3A1-7&amp;version=KJV">2 Samuel 12, verses 1–7 (KJV)</a></li>
      </ul>
    </article>
  );
}

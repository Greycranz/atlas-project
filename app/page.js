'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import Chart from 'chart.js/auto';

export default function Home() {
  const didInit = useRef(false);

  useEffect(() => {
    // Guard so the imperative globe/charts only initialize once.
    if (didInit.current) return;
    didInit.current = true;

    // three.js and Chart.js are imported above; the original artifact used the
    // browser globals THREE and Chart, so we expose them on window for the
    // ported imperative code below.
    window.THREE = THREE;
    window.Chart = Chart;

    /* ============================================================
       DATA — every figure is ILLUSTRATIVE and rounded for a class
       exemplar. Students should verify and cite current sources:
       World Bank, UNDP (HDI), Freedom House, Transparency Int'l (CPI),
       V-Dem, IDEA (turnout). ============================================================ */

    const COUNTRIES = {

    /* ===================== CHINA ===================== */
    china:{
      name:"China", emphasis:"China", flag:"🇨🇳", crest:"龍",
      tag:"Authoritarian One-Party State", accent:"#C8102E",
      coords:{lat:35,lon:105},
      lede:"A one-party state where the Communist Party and the government are fused into a single, disciplined hierarchy directed from the top.",
      meta:[{n:"1.41B",l:"Population"},{n:"Unitary",l:"State Structure"},{n:"1 Party",l:"CCP Monopoly"},{n:"0.79",l:"HDI (illus.)"}],
      political:`<p>China is a <span class="term">unitary</span>, single-party <span class="term">authoritarian regime</span> in which the Chinese Communist Party (CCP) is constitutionally guaranteed a monopoly on power. The <strong>state</strong> and the <strong>party</strong> are deliberately fused: nearly every government body has a parallel party committee that holds real authority. There is no separation of powers in the liberal sense — the Party leads the legislature, executive, judiciary, and military.</p>
      <p>Power is acquired and maintained through the Party itself rather than competitive elections. The paramount leader serves as <strong>General Secretary of the CCP</strong>, <strong>Chairman of the Central Military Commission</strong>, and <strong>President</strong> — three titles that bundle party, military, and state control. Advancement runs through the <span class="term">nomenklatura</span> system, in which the Party vets and appoints officials. The removal of presidential term limits in 2018 concentrated power further.</p>
      <p>The <strong>National People's Congress</strong> (nearly 3,000 delegates) is the constitutional legislature, but it meets briefly and overwhelmingly ratifies decisions already made by Party elites — earning its reputation as a "rubber stamp." The <strong>President</strong> is head of state, while the <strong>State Council</strong>, led by the Premier, is the executive cabinet that administers the economy and bureaucracy.</p>
      <p>The regime's <span class="term">legitimacy</span> rests less on elections than on <strong>performance</strong> (decades of growth and poverty reduction), <strong>nationalism</strong>, and Marxist-Leninist ideology — what scholars call "performance legitimacy."</p>`,
      compare1:{c:"United Kingdom",t:"Leadership Selection",p:"In the UK, the head of government emerges from open, competitive multiparty elections and must command a majority in the elected House of Commons. In China, the top leader is selected internally by Party elites with no competitive national vote. Both systems produce a powerful chief executive, but British leaders are removable by voters and Parliament, while Chinese leadership transitions occur within a closed Party hierarchy."},
      culture:`<p>Citizens are politically <span class="term">socialized</span> through a tightly coordinated system of state education, Party youth organizations, and "patriotic education" campaigns that link loyalty to the CCP with national pride. The result is a political culture that prizes stability, collective achievement, and deference to authority.</p>
      <p>Participation is real but <strong>constrained and channeled</strong>: villagers vote in local committee elections, citizens file petitions and use social media to flag local grievances, and the Party monitors public opinion closely. What does not exist is the right to organize opposition parties, protest the central government, or vote it out.</p>
      <p>Media and the internet are governed by the <strong>"Great Firewall"</strong> and pervasive censorship. By controlling information, the state shapes the very boundaries of acceptable political thought, making organized dissent difficult and reinforcing regime-friendly attitudes.</p>`,
      compare2:{c:"Mexico",t:"Civic Participation",p:"Mexico's citizens participate through genuinely competitive elections, an independent electoral institute (INE), free protest, and a critical (if endangered) press. Chinese participation is permitted only in non-threatening forms and is filtered through the Party. The contrast shows how the same word — 'participation' — means consent and accountability in a democracy, but managed feedback in an authoritarian state."},
      policies:[
        {t:"Economic Modernization & Market Reform",purpose:"Transform a centrally planned economy into a globally competitive, state-guided market economy.",stake:"CCP leadership, state-owned enterprises, private entrepreneurs, foreign investors, rural migrant workers.",out:"Since 1978's 'Reform and Opening,' China lifted roughly 800 million people out of poverty and became the world's second-largest economy.",chal:"Slowing growth, high local-government debt, an aging population, and widening urban–rural inequality."},
        {t:"Environmental & Pollution Policy",purpose:"Curb dangerous air and water pollution while pledging carbon neutrality by 2060.",stake:"Citizens facing smog, heavy industry, the renewables sector, global climate partners.",out:"China became the world's largest producer of solar panels, EVs, and wind capacity while declaring a 'war on pollution.'",chal:"Continued heavy reliance on coal and the tension between climate goals and growth/employment."},
        {t:"Social Control & Internet Regulation",purpose:"Maintain Party authority and social stability through information control and surveillance.",stake:"Citizens, tech firms, security services, dissidents and minorities.",out:"A sophisticated censorship and monitoring apparatus (Great Firewall, real-name registration, surveillance) limits organized opposition.",chal:"Balancing innovation and a connected economy against the demands of control; international criticism over rights."}
      ],
      policyCompare:"Compared with Russia, both states censor media and suppress organized opposition, but China's control is more technologically pervasive and institutionalized, while Russia relies more heavily on propaganda, selective repression, and managed elections.",
      charts:[
        {id:"china1",title:"Internet Freedom: China vs. UK",cap:"China posts among the world's lowest 'Freedom on the Net' scores, illustrating how information control underpins its regime; the UK sits near the open end of the scale.",src:"Illustrative · cf. Freedom House, Freedom on the Net",
          cfg:{type:"bar",data:{labels:["China","United Kingdom"],datasets:[{label:"Internet Freedom (0–100, higher = freer)",data:[9,79],backgroundColor:["#C8102E","#7A2233"]}]},opt:{indexAxis:'y'}}},
        {id:"china2",title:"Real GDP Growth Rate (%)",cap:"China's growth has cooled from double digits toward roughly 5%, a central challenge for a regime whose legitimacy depends on economic performance.",src:"Illustrative trend · cf. World Bank / IMF",
          cfg:{type:"line",data:{labels:["2014","2016","2018","2020","2022","2024"],datasets:[{label:"GDP growth %",data:[7.4,6.8,6.7,2.2,3.0,5.0],borderColor:"#C8102E",backgroundColor:"rgba(200,16,46,.12)",fill:true,tension:.35}]}}}
      ],
      table:{cap:"Key Indicators — China (illustrative)",head:["Indicator","Value","Comparison"],rows:[
        ["GDP (nominal)","≈ $17.8 trillion","#2 globally, after the U.S."],
        ["GDP per capita","≈ $12,500","Below UK (~$49k)"],
        ["HDI","≈ 0.79 (High)","Below UK; above Nigeria"],
        ["Corruption Perceptions Index","≈ 42 / 100","Cleaner than Russia (~26)"],
        ["National competitive elections","None","Contrast: UK, Mexico hold them"]
      ]},
      essayQ:"How do China's authoritarian institutions shape policy outcomes differently than democratic regimes?",
      essay:`<p>China offers one of the clearest demonstrations of how political institutions, not just leaders, determine the kind of policy a state can produce. Because the Chinese Communist Party fuses the party, state, and military into a single hierarchy, the regime can set a goal and pursue it with a speed and scale that few democracies can match. The same institutional design that delivers rapid results, however, also removes the accountability mechanisms that democracies use to catch and correct mistakes.</p>
      <p>The advantages of authoritarian institutions are visible in China's developmental record. With no competing parties to satisfy, no independent legislature to bargain with, and no election cycle to interrupt long-term plans, the Party can commit to multi-decade strategies. Its market reforms after 1978 lifted roughly 800 million people out of poverty, and its more recent industrial policy made China the world leader in solar, wind, and electric-vehicle manufacturing. When the leadership decides to build high-speed rail or transition to renewables, it can direct state-owned enterprises, mobilize capital, and override local opposition without the veto points that slow democratic policymaking.</p>
      <p>Yet the absence of those veto points is also the system's central weakness. In a democracy such as the United Kingdom, a flawed policy can be challenged by the opposition, scrutinized by a free press, struck down by independent courts, or punished at the ballot box. China's institutions deliberately suppress each of these checks. The National People's Congress ratifies rather than restrains, the judiciary answers to the Party, and the Great Firewall limits the flow of information that might expose policy failures. The human cost of this design appeared during the rigid "zero-COVID" lockdowns, which were sustained long after evidence suggested they were causing severe economic and social harm, precisely because no institution could safely force a course correction.</p>
      <p>The contrast with a democratic regime is therefore not simply about freedom versus control; it is about how errors are handled. Democratic institutions are slower and noisier, but they are designed to be self-correcting: bad policies generate organized opposition and electoral consequences. Authoritarian institutions are faster and quieter, but they concentrate the risk of catastrophic error in a small, insulated leadership that may not receive honest information.</p>
      <p>This trade-off explains why China can simultaneously appear remarkably effective and dangerously brittle. Performance legitimacy — the idea that citizens accept Party rule in exchange for prosperity and stability — works only as long as outcomes remain strong. When growth slows or a policy fails dramatically, an authoritarian state has no built-in way to channel public frustration into peaceful change, leaving repression or instability as the main alternatives.</p>
      <p>Comparing China with the United Kingdom shows that institutions function like the rules of a game: they determine who can act, who can object, and what happens when something goes wrong. Authoritarian institutions optimize for decisive, unified action and pay for it in accountability; democratic institutions optimize for accountability and pay for it in speed. China's outcomes — extraordinary growth alongside extraordinary vulnerability to unchecked mistakes — are the predictable product of the institutional choices the Party has made.</p>`,
      essayWC:"≈ 600 words",
      reflectionTitle:"What This Country Taught Us",
      reflection:`<p>Studying China reshaped how we think about the relationship between freedom and effectiveness. It is tempting to assume that democracy is always more efficient, but China shows that authoritarian institutions can deliver dramatic results — at the price of accountability and the right to correct course. The most important lesson was conceptual: a country's <em>outcomes</em> flow directly from its <em>institutions</em>, not merely from the talents of its leaders.</p>`,
      global:{b:"Connected Global Issue — Globalization",t:"China is the clearest case study in globalization's promise and tension. Its integration into world trade transformed the global economy and lifted hundreds of millions out of poverty, yet its rise has also sparked debates over supply-chain dependence, technology competition, and whether economic openness inevitably brings political openness. China suggests it does not — a finding with global consequences."}
    },

    /* ===================== IRAN ===================== */
    iran:{
      name:"Iran", emphasis:"Iran", flag:"🇮🇷", crest:"☫",
      tag:"Theocratic–Authoritarian Hybrid", accent:"#1F6F54",
      coords:{lat:32,lon:53},
      lede:"A 'managed' republic where elected institutions operate beneath an unelected clerical authority that holds the final word on power.",
      meta:[{n:"89M",l:"Population"},{n:"Theocracy",l:"Regime Type"},{n:"Hybrid",l:"Elected + Clerical"},{n:"0.78",l:"HDI (illus.)"}],
      political:`<p>Iran is a <span class="term">theocratic–authoritarian hybrid</span>: it holds elections and has a republican structure, but ultimate <span class="term">sovereignty</span> rests with unelected religious authority. The system is built on the doctrine of <em>velayat-e faqih</em> — "guardianship of the jurist."</p>
      <p>The <strong>Supreme Leader</strong> (currently Ayatollah Khamenei) is the most powerful figure, serving for life. He commands the armed forces and the Revolutionary Guard, appoints the heads of the judiciary and state media, and sets the overall direction of the state. The <strong>President</strong>, by contrast, is popularly elected and runs the day-to-day government and economy — but remains clearly subordinate to the Supreme Leader.</p>
      <p>Religious institutions are woven directly into lawmaking. The <strong>Guardian Council</strong> — twelve clerics and jurists — vets all candidates for office and can veto legislation it deems un-Islamic, while the <strong>Assembly of Experts</strong> (itself elected from vetted clerics) selects and theoretically supervises the Supreme Leader. The elected <strong>Majlis</strong> (parliament) passes laws, but only within boundaries the clerical bodies allow.</p>
      <p>The result is real electoral activity inside a cage: voters choose among candidates that the regime has pre-approved, making Iran a textbook case of <strong>managed or "illiberal" democracy</strong>.</p>`,
      compare1:{c:"United Kingdom",t:"Elections & Candidate Choice",p:"In the UK, any citizen meeting basic legal requirements can stand for Parliament, and parties compete freely. In Iran, the Guardian Council disqualifies large numbers of candidates before voters ever see a ballot. Both hold elections, but only the British system allows genuine, unfiltered competition — the difference between selecting leaders and merely ratifying pre-approved ones."},
      culture:`<p>Religion is the organizing principle of Iranian political culture. Shia Islam shapes law, education, and public life, and the state actively promotes religious identity. Yet Iranian society is also young, highly literate, and increasingly divided between regime loyalists and citizens seeking greater freedom.</p>
      <p>Citizens engage through <strong>voting, protest, and civil society</strong>. Turnout has historically been high in some elections but has fallen as disillusionment grows. Iran also has a powerful tradition of mass protest — from the 2009 Green Movement to the 2022 "Woman, Life, Freedom" protests sparked by the death of Mahsa Amini — showing a population willing to challenge the state despite severe risks.</p>
      <p>The regime responds with internet restrictions, arrests, and crackdowns, making organized civil society fragile and often underground.</p>`,
      compare2:{c:"Nigeria",t:"Political Participation",p:"Both Iran and Nigeria have energetic, youthful populations that participate through voting and protest, but the constraints differ. Iranian participation is limited by clerical vetting and religious law; Nigerian participation is limited more by insecurity, corruption, and ethnic-religious division within an open multiparty system. Iran restricts who may compete; Nigeria struggles to make open competition fair and safe."},
      policies:[
        {t:"Nuclear Program & Foreign Relations",purpose:"Develop nuclear capacity and project regional power while managing international pressure.",stake:"Supreme Leader, Revolutionary Guard, citizens facing sanctions, the U.S., EU, and regional rivals.",out:"The 2015 JCPOA traded nuclear limits for sanctions relief; its later collapse renewed isolation and tension.",chal:"Balancing national pride and deterrence against the crushing economic cost of sanctions."},
        {t:"Gender Rights & Women's Participation",purpose:"Enforce religiously grounded social rules, including mandatory hijab laws.",stake:"Women, religious authorities, reform movements, security forces.",out:"Women are highly educated and vote, but face legal restrictions; enforcement triggered the 2022 nationwide protests.",chal:"Deep tension between an educated female population and the regime's religious mandates."},
        {t:"Economic Policy Under Sanctions",purpose:"Sustain an oil-dependent economy while isolated from much of the global financial system.",stake:"Citizens facing inflation, oil sector, the Revolutionary Guard's business networks.",out:"Sanctions have driven high inflation, a weak currency, and unemployment, fueling discontent.",chal:"Over-reliance on oil and limited access to global trade and investment."}
      ],
      policyCompare:"Compared with Russia, both states use energy exports and resist Western pressure, but Russia is a major global power leveraging its resources offensively, while Iran is a sanctioned regional power whose economy is largely defensive and survival-oriented.",
      charts:[
        {id:"iran1",title:"Human Development: Iran vs. Nigeria",cap:"Iran's literacy and HDI substantially exceed Nigeria's, showing that an authoritarian system can still invest heavily in education and health.",src:"Illustrative · cf. UNDP HDI, UNESCO",
          cfg:{type:"bar",data:{labels:["HDI (×100)","Literacy %"],datasets:[{label:"Iran",data:[78,86],backgroundColor:"#1F6F54"},{label:"Nigeria",data:[55,62],backgroundColor:"#0A8754"}]}}},
        {id:"iran2",title:"Voter Turnout Trend (%)",cap:"Turnout in Iranian elections has declined as citizens grow disillusioned with vetted choices — a quiet form of protest within a managed system.",src:"Illustrative trend · cf. Iran Ministry of Interior reports",
          cfg:{type:"line",data:{labels:["2013","2017","2021","2024"],datasets:[{label:"Presidential / Majlis turnout %",data:[73,73,49,41],borderColor:"#1F6F54",backgroundColor:"rgba(31,111,84,.12)",fill:true,tension:.3}]}}}
      ],
      table:{cap:"Key Indicators — Iran (illustrative)",head:["Indicator","Value","Comparison"],rows:[
        ["HDI","≈ 0.78 (High)","Comparable to Mexico; above Nigeria"],
        ["Literacy rate","≈ 86%","Well above Nigeria (~62%)"],
        ["GDP per capita","≈ $4,400","Below Mexico; sanctions-affected"],
        ["Corruption Perceptions Index","≈ 24 / 100","Among the lower scores studied"],
        ["Candidate vetting","Guardian Council","Contrast: open competition in UK"]
      ]},
      essayQ:"To what extent does Iran's theocratic system limit citizen participation compared to democratic regimes?",
      essay:`<p>Iran is often described as a democracy because it holds frequent elections with high formal participation. A closer look at its institutions, however, reveals a theocratic system that permits participation only within boundaries set by unelected clerics. Compared with a democratic regime, Iran limits citizen participation not by banning it outright, but by controlling the choices available — a more subtle and arguably more durable form of restriction.</p>
      <p>The clearest limit is the power of the Guardian Council to vet candidates. Before any election, this body of twelve clerics and jurists screens those who wish to run and routinely disqualifies reformists and critics. As a result, Iranians can vote, but they choose only among candidates the regime finds acceptable. In a democratic regime such as the United Kingdom, by contrast, parties and individuals compete freely, and voters — not an appointed religious body — decide which ideas survive. Iranian participation is therefore real in turnout but hollow in substance.</p>
      <p>A second limit is the supremacy of unelected authority. Even when Iranians elect a president who promises reform, that president remains subordinate to the Supreme Leader, who controls the military, judiciary, and media for life. Citizens can change the government's personnel but not its fundamental direction. This ceiling on what elections can accomplish distinguishes Iran sharply from democracies, where elected officials hold genuine final authority and can be removed by voters.</p>
      <p>Religion provides a third channel of control. Because law is grounded in clerical interpretation of Islam, entire areas of policy — particularly women's rights and personal freedoms — are placed beyond democratic debate. The mandatory hijab laws that sparked the 2022 "Woman, Life, Freedom" protests are not subject to ordinary legislative bargaining; they flow from religious authority. In a democratic regime, such deeply contested social questions are decided through elections, courts, and public debate.</p>
      <p>Yet it would be a mistake to conclude that Iranians are passive. The 2009 Green Movement and the 2022 protests show a population willing to participate through extraordinary means — mass demonstrations, strikes, and civil disobedience — precisely because ordinary channels are blocked. This pattern reveals something important: when a regime narrows formal participation, citizens often turn to informal and riskier forms of it. Declining voter turnout in recent elections functions as its own silent protest, a refusal to legitimize vetted choices.</p>
      <p>The comparison with democratic regimes ultimately turns on a single question: who sets the limits of acceptable politics? In a democracy, those limits are set by the voters and can be renegotiated at every election. In Iran, they are set by clerics and lie largely outside the reach of the ballot. Iran's theocratic institutions thus permit a great deal of political activity while reserving all decisive power for an unelected elite. Citizen participation is not absent — it is contained. That containment, rather than outright prohibition, is the defining way Iran's theocratic system limits its people compared with the democracies it superficially resembles.</p>`,
      essayWC:"≈ 590 words",
      reflectionTitle:"What This Country Taught Us",
      reflection:`<p>Iran taught us to look beneath the surface of elections. A country can hold frequent, high-turnout votes and still deny its citizens real choice. The concept of a "managed democracy" became concrete: the most powerful restriction on participation is not banning the ballot, but controlling who appears on it. We also gained respect for the courage of citizens who protest when ordinary channels are closed.</p>`,
      global:{b:"Connected Global Issue — Democratization",t:"Iran complicates the hopeful idea that modernization automatically produces democracy. It has a young, literate, urban population — the classic ingredients for democratization — yet its clerical institutions have proven remarkably resilient. Iran shows that democratization is not inevitable; it depends on whether institutions allow real competition, a lesson with global relevance as hybrid regimes spread."}
    },

    /* ===================== MEXICO ===================== */
    mexico:{
      name:"Mexico", emphasis:"Mexico", flag:"🇲🇽", crest:"🦅",
      tag:"Federal Presidential Democracy", accent:"#C2562E",
      coords:{lat:23,lon:-102},
      lede:"A young, competitive democracy that overcame one-party dominance, now testing whether strong institutions can withstand violence and concentrated executive power.",
      meta:[{n:"129M",l:"Population"},{n:"Federal",l:"31 States + CDMX"},{n:"6-yr",l:"Presidency (no reelection)"},{n:"0.78",l:"HDI (illus.)"}],
      political:`<p>Mexico is a <span class="term">federal presidential democracy</span>. Like the United States, it divides power between a national government and 31 states (plus Mexico City) and separates the executive, legislature, and judiciary.</p>
      <p>The <strong>President</strong> is both head of state and head of government, directly elected for a single six-year term known as the <em>sexenio</em>, with <strong>no reelection</strong> — a rule born from the country's revolutionary history to prevent dictatorship. The <strong>Congress</strong> is bicameral (Senate and Chamber of Deputies), and an independent judiciary, anchored by the Supreme Court, interprets the constitution.</p>
      <p>A crucial institution is the <strong>National Electoral Institute (INE)</strong>, an autonomous body that organizes elections and is widely credited with making Mexican democracy credible after decades of fraud.</p>
      <p>Political life is shaped by three major parties: the <strong>PRI</strong>, which governed almost without interruption for 71 years until 2000; the center-right <strong>PAN</strong>; and the left-wing <strong>MORENA</strong>, the dominant force behind recent presidents. Mexico's 2000 transition — when the PRI first lost the presidency — marks one of the modern era's clearest cases of <strong>democratic consolidation</strong>.</p>`,
      compare1:{c:"Russia",t:"Leadership Selection",p:"On paper, Mexico and Russia both elect powerful presidents. In practice, Mexico's single-term limit and independent electoral institute force genuine turnover — the same party cannot simply entrench a leader. Russia's managed elections and weak term limits have kept one figure dominant for over two decades. Mexico shows competitive selection; Russia shows the ritual of selection without the substance."},
      culture:`<p>Mexican political culture has shifted from the clientelism of the PRI era toward active, competitive democracy. <strong>Voter turnout</strong> is moderate to high — around 60% in recent presidential elections — and civil society, unions, and student movements are vibrant.</p>
      <p>The press is free and energetic, but Mexico is also one of the most dangerous countries in the world for journalists, a reminder that legal freedom and real-world safety are not the same. Citizens increasingly use protest and social media to demand accountability on corruption and security.</p>
      <p>A lingering legacy of the PRI era is <strong>clientelism</strong> — the exchange of votes for favors — which competes with a growing culture of independent civic engagement, especially among younger and urban voters.</p>`,
      compare2:{c:"United Kingdom",t:"Political Participation",p:"Mexican and British turnout levels are broadly similar (around 60%), and both feature competitive parties and a free press. The key difference is context: British participation occurs in a stable, low-violence environment, while Mexican civic life unfolds amid cartel violence and threats to journalists. Both are democracies, but Mexican participation requires more courage."},
      policies:[
        {t:"Security & Drug Policy",purpose:"Reduce cartel violence and reassert state control over territory.",stake:"Citizens, cartels, military and police, the United States.",out:"Militarized strategies have weakened some cartels but produced fragmentation and persistently high homicide rates.",chal:"Corruption, the U.S. drug market and arms flows, and debate over militarization vs. social policy."},
        {t:"Education Reform",purpose:"Improve quality and accountability in a large, unequal public school system.",stake:"Students, the powerful teachers' unions, state and federal governments.",out:"Reforms have repeatedly clashed with union power and been revised by successive administrations.",chal:"Deep regional inequality and entrenched union politics."},
        {t:"Immigration & Migration Policy",purpose:"Manage Mexico's dual role as a country of transit, origin, and increasingly destination for migrants.",stake:"Migrants, the U.S. government, border communities, employers.",out:"Mexico has taken on greater enforcement responsibilities under U.S. pressure while millions of its citizens live abroad.",chal:"Balancing humanitarian obligations, sovereignty, and economic dependence on the U.S."}
      ],
      policyCompare:"Compared with Nigeria, both democracies struggle to deliver security and curb corruption despite competitive elections, showing that strong electoral institutions do not automatically produce strong state capacity to govern.",
      charts:[
        {id:"mexico1",title:"Voter Turnout: Mexico vs. UK",cap:"Mexico's presidential turnout rivals that of the established UK democracy, evidence of a consolidated and engaged electorate.",src:"Illustrative · cf. IDEA, INE, UK Electoral Commission",
          cfg:{type:"bar",data:{labels:["Mexico (2024)","UK (2024)"],datasets:[{label:"Turnout %",data:[61,60],backgroundColor:["#C2562E","#7A2233"]}]}}},
        {id:"mexico2",title:"GDP per Capita Trend (USD)",cap:"Mexico's income has grown unevenly; as a 'developing' democracy it sits well below the UK but far above Nigeria.",src:"Illustrative trend · cf. World Bank",
          cfg:{type:"line",data:{labels:["2010","2014","2018","2022","2024"],datasets:[{label:"GDP per capita (USD)",data:[9300,10800,9700,11000,11500],borderColor:"#C2562E",backgroundColor:"rgba(194,86,46,.12)",fill:true,tension:.3}]}}}
      ],
      table:{cap:"Key Indicators — Mexico (illustrative)",head:["Indicator","Value","Comparison"],rows:[
        ["GDP per capita","≈ $11,500","Below UK (~$49k); above Nigeria"],
        ["Voter turnout (2024)","≈ 61%","Comparable to the UK"],
        ["HDI","≈ 0.78 (High)","Similar to Iran"],
        ["Corruption Perceptions Index","≈ 31 / 100","Below UK; a persistent challenge"],
        ["Presidential term","6 yrs, no reelection","Contrast: Russia's long tenures"]
      ]},
      essayQ:"How do Mexico's democratic institutions promote political stability and citizen engagement?",
      essay:`<p>Mexico is a powerful example of how democratic institutions can transform a political system. For most of the twentieth century, Mexico was governed by a single party, the PRI, in a system that combined the rituals of democracy with the reality of one-party control. Over the past three decades, the construction of genuinely independent institutions converted that hollow system into a competitive democracy — and in doing so promoted both stability and citizen engagement.</p>
      <p>The single most important institution is the National Electoral Institute (INE). By creating an autonomous, professional body to organize and certify elections, Mexico solved the credibility problem that had poisoned its politics. Once citizens trusted that votes were counted fairly, the PRI's 2000 defeat could be accepted peacefully rather than triggering crisis. This is the foundation of stability: when losers believe they lost fairly and can win next time, they work within the system instead of trying to overthrow it.</p>
      <p>A second stabilizing institution is the constitutional ban on presidential reelection. Born from the revolutionary slogan of "no reelection," the single six-year <em>sexenio</em> guarantees regular turnover at the top. No president can entrench himself indefinitely, which forces ambitious politicians to channel their energy into building parties and winning future elections rather than seizing permanent power. This rule sharply distinguishes Mexico from hybrid regimes like Russia, where weak limits allow a single leader to dominate for decades.</p>
      <p>These institutions also actively promote citizen engagement. Because elections are competitive and credible, voting actually matters, and turnout in presidential contests has remained around 60% — comparable to long-established democracies. Federalism reinforces engagement by creating thousands of state and local offices, giving citizens multiple points of access and allowing opposition parties to govern regionally even when they lose nationally. A free press and active civil society further mobilize citizens around issues like corruption and security.</p>
      <p>It would be dishonest, however, to present Mexico as a finished success. Its institutions promote stability and engagement, but they have not yet solved the country's deepest problems. Cartel violence, the murder of journalists, and persistent corruption show that strong electoral institutions do not automatically create a strong, capable state. Recent moves to weaken the autonomy of bodies like the INE and the judiciary raise concerns that the very institutions responsible for Mexico's progress could be eroded by concentrated executive power.</p>
      <p>This tension is itself instructive. Mexico demonstrates that democratic stability is not a permanent achievement but an ongoing process that depends on protecting the independence of key institutions. The same INE that made democracy credible must be defended in every administration; the same term limits that prevent dictatorship must not be quietly undone. Compared with the United Kingdom, where democratic norms are deeply rooted, Mexico is still consolidating — proving its institutions election by election.</p>
      <p>In the end, Mexico shows that institutions, not personalities, are what make a democracy stable and participatory. Independent elections, enforced turnover, and federal access turned a one-party state into a competitive democracy with an engaged citizenry. Whether that achievement endures will depend on whether Mexicans continue to defend the institutions that made it possible.</p>`,
      essayWC:"≈ 610 words",
      reflectionTitle:"What This Country Taught Us",
      reflection:`<p>Mexico taught us that democracy is built, not given. The creation of one credible institution — the INE — changed the entire political game by making elections trustworthy. We also learned that democratic institutions can succeed at one task (fair elections) while still struggling at another (public safety), and that the hardest part of democracy may be protecting institutions once they exist.</p>`,
      global:{b:"Connected Global Issue — Democratic Backsliding",t:"Mexico sits at the center of a global debate about democratic backsliding. Having impressively consolidated its democracy, it now faces pressure on the independence of its courts and electoral bodies. Mexico's experience asks a question relevant worldwide: can young democracies protect the institutions that created them when powerful, popular leaders seek to weaken the checks on their power?"}
    }
    ,

    /* ===================== NIGERIA ===================== */
    nigeria:{
      name:"Nigeria", emphasis:"Nigeria", flag:"🇳🇬", crest:"🦅",
      tag:"Federal Presidential Democracy (Developing)", accent:"#0A8754",
      coords:{lat:9,lon:8},
      lede:"Africa's most populous democracy, where federalism is engineered to hold together a vast mosaic of ethnic, religious, and regional identities.",
      meta:[{n:"223M",l:"Population"},{n:"36",l:"Federal States"},{n:"250+",l:"Ethnic Groups"},{n:"0.55",l:"HDI (illus.)"}],
      political:`<p>Nigeria is a <span class="term">federal presidential democracy</span> deliberately designed to manage extraordinary diversity. With more than 250 ethnic groups and a population split between a largely Muslim north and a largely Christian south, the country's central institutional challenge is unity.</p>
      <p>Its <strong>federal system</strong> divides power among 36 states and a central government, allowing regions significant autonomy. The constitution enforces a <strong>"federal character"</strong> principle, requiring that government appointments reflect the country's diversity, and an informal "zoning" convention rotates the presidency between north and south to prevent any region from monopolizing power.</p>
      <p>The national government separates the <strong>executive</strong> (a directly elected President), a bicameral <strong>National Assembly</strong> (Senate and House of Representatives), and a <strong>judiciary</strong>. The dominant parties are the <strong>APC</strong> and the <strong>PDP</strong>.</p>
      <p>Nigeria's 2015 election — the first time an incumbent president peacefully handed power to an opposition winner — was a milestone for African democracy, even as the system continues to struggle with insecurity and corruption.</p>`,
      compare1:{c:"Mexico & the UK",t:"Federalism vs. Unitary Design",p:"Nigeria's federalism resembles Mexico's: both divide power among states to manage a large, diverse population. The contrast is sharpest with the United Kingdom's traditionally unitary system, where sovereignty rests in a single Parliament. Nigeria's federalism is not just administrative convenience — it is a survival strategy for a country whose diversity could otherwise pull it apart."},
      culture:`<p>Nigerian political culture is defined by <strong>ethnic, religious, and regional identity</strong>. Voting and political alliances often follow these lines, which can both mobilize citizens and deepen division. Parties function as much as regional and ethnic coalitions as ideological movements.</p>
      <p>Despite these strains, Nigeria has an energetic civil society and a famously vibrant press and online culture. The <strong>#EndSARS movement of 2020</strong>, a youth-led protest against police brutality, showed a new generation using social media to demand accountability across ethnic and religious lines.</p>
      <p>Participation is high in enthusiasm but undermined by <strong>insecurity, vote-buying, and logistical problems</strong>, which depress official turnout and can distort results.</p>`,
      compare2:{c:"China & Iran",t:"Political Participation",p:"Nigeria allows the open, competitive, multiparty protest and voting that China forbids and Iran tightly vets. The Nigerian challenge is the mirror image of theirs: where China and Iran restrict who may participate, Nigeria permits broad participation but struggles to make it safe, fair, and free of manipulation. Open competition is necessary but not sufficient for healthy democracy."},
      policies:[
        {t:"Oil & Energy Policy",purpose:"Manage the oil wealth that dominates exports and government revenue.",stake:"Federal government, oil companies, Niger Delta communities, ordinary consumers.",out:"Oil funds the state but has fueled the 'resource curse': corruption, environmental damage, and neglect of other sectors. Removing fuel subsidies in 2023 cut costs but spiked prices.",chal:"Over-dependence on oil, theft and pipeline sabotage, and managing painful subsidy reform."},
        {t:"Anti-Corruption Measures",purpose:"Reduce the corruption that drains public resources and erodes trust.",stake:"Citizens, the EFCC anti-corruption agency, political elites.",out:"Agencies like the EFCC have pursued high-profile cases, but enforcement is uneven and often seen as politicized.",chal:"Corruption is deeply embedded in patronage networks, making reform slow and politically risky."},
        {t:"Education Reform",purpose:"Expand access and quality for a fast-growing, youthful population.",stake:"Students, teachers, state and federal governments, families.",out:"Enrollment has risen, but millions of children remain out of school, especially in the insecure north.",chal:"Insecurity (e.g., school kidnappings), underfunding, and sharp regional inequality."}
      ],
      policyCompare:"Compared with Iran, another resource-dependent state, Nigeria's oil wealth flows through a corrupt but open political system, while Iran's flows through a closed clerical one — showing that the 'resource curse' takes different forms under democratic versus authoritarian institutions.",
      charts:[
        {id:"nigeria1",title:"HDI: Nigeria vs. Mexico vs. UK",cap:"Nigeria's HDI lags well behind the other studied democracies, underscoring the development gap a young democracy must close while building institutions.",src:"Illustrative · cf. UNDP Human Development Report",
          cfg:{type:"bar",data:{labels:["Nigeria","Mexico","United Kingdom"],datasets:[{label:"HDI",data:[0.55,0.78,0.94],backgroundColor:["#0A8754","#C2562E","#7A2233"]}]},opt:{scaleMax:1}}},
        {id:"nigeria2",title:"Population by Religion (illustrative)",cap:"Nigeria's near-even Muslim–Christian split shapes its 'zoning' of power and its federal character principle — diversity engineered into the institutions themselves.",src:"Illustrative estimate · cf. Pew Research",
          cfg:{type:"doughnut",data:{labels:["Muslim (North)","Christian (South)","Other / Indigenous"],datasets:[{data:[51,46,3],backgroundColor:["#0A8754","#C2562E","#b6883b"]}]}}}
      ],
      table:{cap:"Key Indicators — Nigeria (illustrative)",head:["Indicator","Value","Comparison"],rows:[
        ["HDI","≈ 0.55 (Low)","Lowest of the six countries"],
        ["Voter turnout (2023)","≈ 27%","Far below Mexico & UK (~60%)"],
        ["GDP","≈ $0.39 trillion","Largest in Africa by some measures"],
        ["Corruption Perceptions Index","≈ 25 / 100","A core governance challenge"],
        ["Ethnic groups","250+","Managed via federal character"]
      ]},
      essayQ:"How does Nigeria's federal system attempt to manage ethnic and regional diversity, and how successful has it been compared to other democracies?",
      essay:`<p>Nigeria poses one of the hardest problems in comparative government: how can a single democratic state govern more than 250 ethnic groups and a population split almost evenly between two major religions? Nigeria's answer is federalism, engineered not merely for administrative efficiency but as a deliberate strategy to hold a fragile nation together. Compared with other democracies, Nigeria's federal design has achieved real stability while exposing the limits of institutions in the face of deep division.</p>
      <p>The core of Nigeria's approach is the division of power among 36 states and a federal center. By giving regions meaningful autonomy, federalism ensures that no single ethnic or religious group can fully dominate the others through the national government alone. This resembles Mexico's federalism and contrasts sharply with the United Kingdom's traditionally unitary system, where one Parliament holds sovereignty. For a country as diverse as Nigeria, concentrating all power in one place would be dangerous; dispersing it lowers the stakes of any single election.</p>
      <p>Nigeria reinforces federalism with two distinctive mechanisms. The constitutional "federal character" principle requires that government appointments reflect the country's diversity, preventing any group from capturing the bureaucracy. An informal "zoning" convention rotates the presidency between the largely Muslim north and the largely Christian south, reassuring each region that it will periodically hold the highest office. These are creative institutional tools designed specifically for a divided society — tools that more homogeneous democracies like the UK never needed to invent.</p>
      <p>By some measures, the strategy has worked. Nigeria has remained a single country despite civil war in its past and immense diversity, and its 2015 election produced a peaceful transfer of power from a ruling party to the opposition — a rare achievement in the region and a sign of democratic maturation. Citizens participate enthusiastically through voting, a free press, and movements like the 2020 #EndSARS protests, which united young people across ethnic lines around a shared demand for accountability.</p>
      <p>Yet the limits of institutional engineering are equally clear. Federalism manages division but does not dissolve it: voting still often follows ethnic and religious lines, and politics can become a contest over which group controls resources rather than a debate over ideas. The system also struggles with problems federalism cannot solve on its own — pervasive corruption, the "resource curse" of oil dependence, and severe insecurity that drives voter turnout to barely 27%. Compared with Mexico, which faces similar struggles, and especially with the wealthier, more stable UK, Nigeria shows that strong democratic design cannot by itself overcome weak state capacity and underdevelopment.</p>
      <p>The Nigerian case therefore delivers a nuanced lesson. Institutions matter enormously: without federalism, federal character, and zoning, it is hard to imagine Nigeria surviving as a unified democracy at all. But institutions are not magic. They can channel and contain division, lower the temperature of conflict, and create incentives for cooperation, yet they cannot instantly create wealth, security, or trust. Nigeria's federalism is best understood as a remarkable success at the task it was built for — keeping a diverse nation together and democratic — even as the country continues to wrestle with the deeper challenges of development that no constitutional design can resolve alone.</p>`,
      essayWC:"≈ 600 words",
      reflectionTitle:"What This Country Taught Us",
      reflection:`<p>Nigeria taught us that institutions can be intentionally designed to solve a specific national problem. Federal character and presidential zoning are creative responses to diversity that we had never encountered. We also learned to separate two things we used to confuse: a country can have genuinely democratic institutions and still struggle badly with state capacity, security, and development.</p>`,
      global:{b:"Connected Global Issue — Inequality & Development",t:"Nigeria embodies the global challenge of inequality and uneven development. Despite vast oil wealth and the largest economy in Africa, a low HDI and the 'resource curse' show how natural riches can coexist with widespread poverty. Nigeria's struggle to convert resources into broad-based human development is a question facing many nations across the Global South."}
    },

    /* ===================== RUSSIA ===================== */
    russia:{
      name:"Russia", emphasis:"Russia", flag:"🇷🇺", crest:"☭",
      tag:"Authoritarian Hybrid (Illiberal)", accent:"#2E4C7E",
      coords:{lat:61,lon:90},
      lede:"A system democratic in form and authoritarian in function, where elections and a constitution coexist with a tightly centralized 'power vertical.'",
      meta:[{n:"144M",l:"Population"},{n:"Semi-Pres.",l:"On Paper"},{n:"Vertical",l:"Real Power Flow"},{n:"0.82",l:"HDI (illus.)"}],
      political:`<p>Russia is best classified as an <span class="term">authoritarian hybrid</span> or "illiberal democracy." Its constitution describes a <span class="term">semi-presidential system</span> with an elected president, a prime minister, a bicameral Federal Assembly (the State Duma and Federation Council), and an independent judiciary. In practice, power is highly centralized in the presidency.</p>
      <p>Since 1999, Vladimir Putin has dominated the system, alternating between president and prime minister and overseeing constitutional changes that could extend his rule into the 2030s. Scholars describe the resulting structure as a <strong>"power vertical"</strong> — a top-down chain of command in which regional governors, courts, parliament, and media all ultimately answer to the Kremlin.</p>
      <p>Formal democratic institutions still exist, but they are <strong>hollowed out</strong>. Elections occur on schedule, yet competition is managed: serious opposition candidates are barred, jailed, or excluded, and the dominant party, <strong>United Russia</strong>, controls the legislature. The institutions of democracy thus provide a veneer of <span class="term">legitimacy</span> while authoritarian control operates beneath them.</p>`,
      compare1:{c:"China & the UK",t:"System Design & Power",p:"Russia sits between China and the UK. Unlike China's openly one-party state, Russia maintains the forms of multiparty democracy; unlike the UK's genuine parliamentary competition, Russia's elections do not allow real alternation of power. China is authoritarian without pretense, the UK is competitive in substance, and Russia is the hybrid in between — democratic in appearance, authoritarian in operation."},
      culture:`<p>Russian political culture blends a tradition of strong central authority with widespread political caution. The state actively cultivates patriotism and the image of a strong leader protecting Russia from external threats.</p>
      <p>Participation through genuine opposition is severely constrained. Protests do occur — supporters of the late opposition figure Alexei Navalny mounted significant demonstrations — but they are met with arrests and harsh laws. Independent civil society and media have been progressively shut down or labeled "foreign agents."</p>
      <p><strong>State media and propaganda</strong> are central to political culture, framing public debate, justifying foreign policy, and marginalizing dissent. For many citizens, the combination of controlled information and real risk makes active opposition rare.</p>`,
      compare2:{c:"Iran & Mexico",t:"Political Culture",p:"Like Iran, Russia uses managed elections and media control to limit dissent, though Russia's legitimacy rests on nationalism and a strong-state tradition rather than religion. The contrast with Mexico is stark: Mexican citizens can vote out the ruling party and protest freely, while Russians face real consequences for organized opposition. Russia channels participation toward the regime; Mexico's can remove it."},
      policies:[
        {t:"Foreign Policy & International Relations",purpose:"Restore Russia's status as a great power and resist Western influence.",stake:"The Kremlin, military and security services, citizens bearing economic costs, neighboring states.",out:"Assertive and often confrontational policy — including the invasion of Ukraine — has reshaped global alliances and brought sweeping sanctions.",chal:"International isolation, the economic and human cost of conflict, and dependence on a few partners."},
        {t:"Economic Policy & State Enterprises",purpose:"Control strategic sectors — especially energy — through state-linked corporations.",stake:"State, energy giants like Gazprom, oligarchs, ordinary consumers.",out:"Energy exports fund the state and serve as a geopolitical tool, but sanctions and over-reliance on oil and gas leave the economy vulnerable.",chal:"Sanctions, lack of diversification, and capital flight."},
        {t:"Media Censorship & Propaganda",purpose:"Maintain regime control over information and public opinion.",stake:"State media, journalists, citizens, the political opposition.",out:"Independent outlets have been shut or exiled; state narratives dominate, sustaining support and suppressing dissent.",chal:"The growth of online and foreign information sources that are harder to fully control."}
      ],
      policyCompare:"Compared with China, Russia relies more on propaganda, nationalism, and selective repression than on China's systematic technological surveillance — two different toolkits for achieving the same authoritarian goal of limiting organized opposition.",
      charts:[
        {id:"russia1",title:"Freedom House Score: Russia vs. China vs. UK",cap:"Russia and China both rank as 'Not Free,' while the UK ranks as 'Free' — a quantitative snapshot of the gulf between hybrid/authoritarian and liberal-democratic regimes.",src:"Illustrative · cf. Freedom House, Freedom in the World",
          cfg:{type:"bar",data:{labels:["Russia","China","United Kingdom"],datasets:[{label:"Freedom score (0–100, higher = freer)",data:[13,9,91],backgroundColor:["#2E4C7E","#C8102E","#7A2233"]}]},opt:{indexAxis:'y'}}},
        {id:"russia2",title:"Composition of Exports (illustrative)",cap:"Russia's heavy dependence on oil and gas makes energy both an economic lifeline and a geopolitical weapon — and a key vulnerability under sanctions.",src:"Illustrative estimate · cf. trade data",
          cfg:{type:"doughnut",data:{labels:["Oil & Gas","Metals","Agriculture","Other"],datasets:[{data:[55,15,12,18],backgroundColor:["#2E4C7E","#6b86b8","#b6883b","#cfd6e3"]}]}}}
      ],
      table:{cap:"Key Indicators — Russia (illustrative)",head:["Indicator","Value","Comparison"],rows:[
        ["HDI","≈ 0.82 (Very High)","Above China; below UK"],
        ["GDP","≈ $2.0 trillion","Mid-sized; energy-reliant"],
        ["Freedom House status","'Not Free' (~13)","With China; far below UK"],
        ["Corruption Perceptions Index","≈ 26 / 100","Similar to Nigeria"],
        ["Real alternation of power","None since 1999","Contrast: Mexico, UK"]
      ]},
      essayQ:"How does Russia's hybrid regime use the institutions of democracy to sustain authoritarian control?",
      essay:`<p>Russia presents a puzzle that pure categories cannot capture. It is not a classic dictatorship with no elections, nor is it a genuine democracy. Instead, it is a hybrid regime that keeps the institutions of democracy — a constitution, elections, parties, and a parliament — while emptying them of real meaning. Understanding Russia requires seeing how authoritarian leaders can use democratic forms as tools of control rather than constraints on power.</p>
      <p>On paper, Russia is a semi-presidential democracy with separated powers and regular elections. The reality is what observers call a "power vertical": a centralized chain of authority in which the presidency dominates the courts, the legislature, regional governments, and the media. Since 1999, Vladimir Putin has stood at the top of this structure, and constitutional changes have been engineered to extend his potential tenure for decades. The institutions did not restrain this concentration of power; they were reshaped to enable it.</p>
      <p>Elections illustrate the strategy most clearly. Russia holds them on schedule, and they produce the appearance of popular consent. But the competition is carefully managed: credible opposition candidates are disqualified, imprisoned, or excluded from the ballot, and the dominant party, United Russia, is guaranteed control of the Duma. The result is the ritual of democracy — voting, results, inaugurations — without its essential function, the genuine possibility of removing those in power. Elections thus generate legitimacy for the regime rather than accountability to the people.</p>
      <p>The same logic governs the media and civil society. Rather than banning all journalism outright as a totalitarian state might, Russia allows information to exist but dominates it. State television frames national debate, independent outlets are shuttered or branded "foreign agents," and propaganda justifies both domestic control and foreign policy. Protest is technically possible, as the demonstrations supporting the late opposition figure Alexei Navalny showed, but it carries severe legal risk. By permitting limited dissent while crushing organized opposition, the regime maintains a façade of openness while ensuring no real challenge can grow.</p>
      <p>This hybrid model offers the Kremlin important advantages over both open authoritarianism and genuine democracy. Compared with China's openly one-party state, Russia's democratic forms provide a cloak of legitimacy at home and a claim to be a "democracy" abroad. Compared with the United Kingdom's competitive system, Russia avoids the central danger of democracy — losing power — because its elections cannot produce alternation. It captures the legitimating benefits of democratic institutions while neutralizing their accountability function.</p>
      <p>The weaknesses of the model are also real. Because the system suppresses honest feedback and independent institutions, it concentrates enormous risk in a single leadership, much as China's system does. Decisions like the invasion of Ukraine, made by an insulated elite and shielded from domestic challenge, can impose vast costs on the country with no institutional brake. A regime that has hollowed out every channel of correction has no safe way to reverse course when it errs.</p>
      <p>Russia therefore teaches a sobering lesson for comparative government: the mere presence of democratic institutions guarantees nothing. Constitutions, elections, and parliaments can serve liberty or disguise its absence, depending on whether real competition is allowed. Russia is the case where the forms remain but the substance has been carefully removed — a democracy in costume, authoritarian underneath.</p>`,
      essayWC:"≈ 620 words",
      reflectionTitle:"What This Country Taught Us",
      reflection:`<p>Russia taught us the most counterintuitive lesson of the project: democratic institutions can be used <em>against</em> democracy. Elections, parties, and constitutions are not automatically good — they can be hollowed into tools that legitimize authoritarian control. We learned to ask not just "does this country hold elections?" but "can the people actually remove their leaders?"</p>`,
      global:{b:"Connected Global Issue — Authoritarianism & Global Order",t:"Russia is at the heart of a global contest between authoritarian and democratic models of governance. Its hybrid regime and assertive foreign policy challenge the post-Cold War international order and inspire other leaders seeking to keep democratic appearances while removing democratic limits. Russia shows that the global struggle over democracy is being fought as much through institutions as through ideas."}
    },

    /* ===================== UNITED KINGDOM ===================== */
    uk:{
      name:"United Kingdom", emphasis:"Kingdom", flag:"🇬🇧", crest:"⚜",
      tag:"Parliamentary Democracy (Constitutional Monarchy)", accent:"#7A2233",
      coords:{lat:54,lon:-2},
      lede:"The model parliamentary democracy: an uncodified constitution, a fusion of executive and legislature, and a monarchy that reigns without ruling.",
      meta:[{n:"67M",l:"Population"},{n:"Unitary*",l:"(w/ devolution)"},{n:"650",l:"MPs in Commons"},{n:"0.94",l:"HDI (illus.)"}],
      political:`<p>The United Kingdom is a <span class="term">parliamentary democracy</span> and <span class="term">constitutional monarchy</span> built on an <strong>uncodified constitution</strong> — a mix of statutes, common law, and convention rather than a single written document. This makes the system unusually flexible.</p>
      <p>Unlike presidential systems, the UK <strong>fuses</strong> the executive and legislature. The <strong>Prime Minister</strong> is not separately elected but is the leader of the party that commands a majority in the <strong>House of Commons</strong> (650 MPs elected by first-past-the-post). The PM and Cabinet govern only as long as they retain that majority — a key source of accountability.</p>
      <p>The <strong>House of Lords</strong> (unelected) revises legislation, while the <strong>monarch</strong> is head of state in a purely ceremonial role: the Crown "reigns but does not rule." A separate <strong>Supreme Court</strong>, created in 2009, provides judicial independence.</p>
      <p>Because there is no codified constitution and Parliament is <span class="term">sovereign</span>, the UK relies heavily on strong democratic norms to limit power — a striking contrast to systems that depend on written constitutional guarantees.</p>`,
      compare1:{c:"Mexico & Nigeria",t:"Parliamentary vs. Presidential",p:"Mexico and Nigeria use presidential systems with a separately elected president and fixed terms, producing clear separation of powers but risking gridlock between branches. The UK fuses executive and legislature, so a governing party with a majority can pass its agenda swiftly and is continuously accountable to Parliament. The British system trades the separation-of-powers checks for speed and clear lines of responsibility."},
      culture:`<p>British political culture is marked by stable, deeply rooted democratic norms, a tradition of civil liberties, and broad acceptance of the rules of the game even amid sharp disagreement. Citizens engage primarily through <strong>voting</strong>, party membership, an aggressive free press, and frequent protest.</p>
      <p>Turnout in general elections is moderate, typically around 60–67%. The two historically dominant parties — <strong>Labour</strong> and the <strong>Conservatives</strong> — now compete with smaller parties, and first-past-the-post shapes how votes translate into seats.</p>
      <p>The UK also makes notable use of <strong>referendums</strong> for major constitutional questions. The 2016 <strong>Brexit referendum</strong> — a direct popular vote to leave the European Union — showed both the power of direct democracy and the deep social divisions such votes can expose.</p>`,
      compare2:{c:"China",t:"Civic Participation",p:"The contrast with China is fundamental. British citizens can freely organize parties, criticize the government, protest, and remove their leaders through elections; the 2016 Brexit referendum even let them directly overrule the political establishment. In China, none of this is possible. The UK shows participation as genuine power; China shows participation as managed feedback."},
      policies:[
        {t:"Healthcare — the NHS",purpose:"Provide universal healthcare free at the point of use, funded by taxation.",stake:"All citizens, NHS staff, the Treasury, an aging population.",out:"The NHS is a source of national pride and broad coverage, but faces funding pressure, staffing shortages, and long waiting times.",chal:"Rising costs of an aging population and political debate over funding and reform."},
        {t:"Immigration Policy",purpose:"Control borders and migration levels, a central issue after Brexit.",stake:"Migrants, employers needing labor, voters, the government.",out:"Post-Brexit policy ended EU free movement and introduced a points-based system, while debates over asylum and small-boat crossings intensified.",chal:"Balancing economic need for workers against political demands to reduce numbers."},
        {t:"Foreign Policy & Brexit",purpose:"Redefine the UK's global role and trade relationships after leaving the EU.",stake:"Exporters, the EU, global partners, citizens of the four nations.",out:"Brexit gave the UK regulatory independence but introduced trade friction with its largest market and renewed tensions over Scotland and Northern Ireland.",chal:"Managing economic costs of new trade barriers and internal pressures on the union."}
      ],
      policyCompare:"Compared with China or Russia, the UK makes major policy through open parliamentary debate, a free press, and even direct referendums — meaning its policies are slower and messier to enact but carry democratic legitimacy that authoritarian decisions lack.",
      charts:[
        {id:"uk1",title:"Human Development: UK vs. Iran",cap:"The UK's very high HDI reflects the wealth and stability of a developed democracy, far above Iran's still-respectable but lower level.",src:"Illustrative · cf. UNDP Human Development Report",
          cfg:{type:"bar",data:{labels:["United Kingdom","Iran"],datasets:[{label:"HDI",data:[0.94,0.78],backgroundColor:["#7A2233","#1F6F54"]}]},opt:{scaleMax:1}}},
        {id:"uk2",title:"General Election Turnout (%)",cap:"British turnout has hovered around 60–67% for decades — healthy engagement, though lower than the spikes seen at major moments like the Brexit referendum (~72%).",src:"Illustrative trend · cf. UK Electoral Commission",
          cfg:{type:"line",data:{labels:["2010","2015","2017","2019","2024"],datasets:[{label:"Turnout %",data:[65,66,69,67,60],borderColor:"#7A2233",backgroundColor:"rgba(122,34,51,.12)",fill:true,tension:.3}]}}}
      ],
      table:{cap:"Key Indicators — United Kingdom (illustrative)",head:["Indicator","Value","Comparison"],rows:[
        ["HDI","≈ 0.94 (Very High)","Highest of the six countries"],
        ["GDP","≈ $3.3 trillion","Among the world's largest"],
        ["Voter turnout (2024)","≈ 60%","Similar to Mexico"],
        ["Corruption Perceptions Index","≈ 71 / 100","Cleanest of the six"],
        ["Freedom House status","'Free' (~91)","Far above China & Russia"]
      ]},
      essayQ:"How does the UK's parliamentary system facilitate or constrain policy implementation compared to presidential or authoritarian regimes?",
      essay:`<p>The United Kingdom is the classic model of parliamentary democracy, and its institutions reveal a distinctive answer to a universal question: how should a state turn political will into actual policy? By fusing the executive and the legislature, the British system makes policy implementation unusually swift and accountable compared with presidential democracies, while remaining fundamentally constrained by democratic norms in ways authoritarian regimes are not.</p>
      <p>The key feature of the UK system is the fusion of powers. The Prime Minister is not elected separately from the legislature; instead, the PM is the leader of whichever party commands a majority in the House of Commons. This means the executive almost always controls the legislature, so a governing party with a solid majority can pass its agenda quickly and with little risk of the gridlock that frequently paralyzes presidential systems. When a presidential democracy like Mexico or Nigeria has a president from one party and a legislature controlled by another, major policy can stall; in the UK, that division is structurally rare.</p>
      <p>This design facilitates decisive policy implementation. A majority government can enact sweeping change — creating the National Health Service, or executing the withdrawal from the European Union after Brexit — without negotiating across separately elected branches. Lines of responsibility are also clear: because the governing party controls policy, voters know exactly whom to credit or blame, which strengthens accountability at the next election.</p>
      <p>Yet the same fusion that speeds implementation also imposes powerful constraints absent in authoritarian regimes. A British government governs only as long as it retains the confidence of the Commons; it can be removed between elections if it loses its majority. It must defend its policies daily in Parliament, including at Prime Minister's Questions, and face a free, aggressive press and an independent judiciary. The uncodified constitution means there is no single document to point to, so the system relies on robust democratic norms — and those norms genuinely bind. When the Supreme Court ruled against the government's attempt to suspend Parliament during the Brexit crisis, the government complied. No such independent check reliably constrains leaders in China or Russia.</p>
      <p>The contrast with authoritarian regimes is therefore instructive. Authoritarian states like China can implement policy even faster than the UK because they face no opposition, free press, courts, or elections at all. But that speed comes without legitimacy or correction: there is no mechanism to stop or reverse a harmful policy. The UK achieves much of the decisiveness of a centralized system while preserving the accountability of a democratic one. Brexit itself demonstrates the difference — it was a wrenching, contested policy, but it was implemented through votes, debate, and legal challenge, giving it democratic legitimacy that an authoritarian decree could never claim.</p>
      <p>The British model is not without costs. The power of a majority government, combined with the absence of a codified constitution, means there are fewer formal "veto points" to block a determined executive than in a presidential system with strong separation of powers. Critics argue this concentrates significant power in the Prime Minister and the governing party. The system's protection against abuse rests heavily on convention and norms rather than written guarantees.</p>
      <p>In comparative terms, the UK occupies a revealing middle position. It implements policy more easily than fragmented presidential democracies, yet remains far more constrained than authoritarian regimes. Its example shows that the design of institutions determines a fundamental trade-off between the speed of governing and the checks on power — and that a parliamentary democracy can capture much of the former without surrendering the latter.</p>`,
      essayWC:"≈ 640 words",
      reflectionTitle:"What This Country Taught Us",
      reflection:`<p>The UK taught us that there is more than one way to build a successful democracy. Coming from a presidential frame of reference, the fusion of executive and legislature seemed strange — until we saw how it produces clear accountability and decisive government. We were also struck that a stable democracy can function with no single written constitution at all, relying instead on the strength of its norms.</p>`,
      global:{b:"Connected Global Issue — Globalization & Sovereignty",t:"Brexit made the UK a global symbol of the tension between globalization and national sovereignty. Its decision to leave the European Union was, at its core, a debate about whether a nation should pool power in international institutions for economic benefit or reclaim full self-government. That question — integration versus sovereignty — now confronts democracies around the world."}
    }

    }; /* end COUNTRIES */

    /* ===================== SYNTHESIS DATA ===================== */
    const ORDER = ["china","iran","mexico","nigeria","russia","uk"];
    const PALETTE = {china:"#C8102E",iran:"#1F6F54",mexico:"#C2562E",nigeria:"#0A8754",russia:"#2E4C7E",uk:"#7A2233"};

    /* ============================================================
       RENDER ENGINE
       ============================================================ */
    Chart.defaults.font.family = "Archivo, sans-serif";
    Chart.defaults.font.size = 12;
    Chart.defaults.color = "#4a463d";
    let chartInstances = [];

    function hexA(hex,a){const h=hex.replace('#','');const r=parseInt(h.substr(0,2),16),g=parseInt(h.substr(2,2),16),b=parseInt(h.substr(4,2),16);return`rgba(${r},${g},${b},${a})`;}

    function destroyCharts(){chartInstances.forEach(c=>{try{c.destroy();}catch(e){}});chartInstances=[];}

    /* scroll-reveal: fade sections up as they enter the viewport */
    let revealObs=null;
    function observeReveals(){
      const els=document.querySelectorAll('.reveal:not(.in)');
      if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return;}
      if(!revealObs){
        revealObs=new IntersectionObserver((entries)=>{
          entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');revealObs.unobserve(en.target);}});
        },{threshold:0.12,rootMargin:'0px 0px -8% 0px'});
      }
      els.forEach(e=>revealObs.observe(e));
    }

    /* reading-progress bar */
    function updateProgress(){
      const st=window.scrollY||document.documentElement.scrollTop||0;
      const h=document.documentElement.scrollHeight-window.innerHeight;
      const bar=document.getElementById('progress');
      if(bar)bar.style.width=(h>0?Math.min(100,(st/h)*100):0)+'%';
    }

    function renderCharts(list){
      list.forEach(ch=>{
        const el=document.getElementById(ch.id);if(!el)return;
        const type=ch.cfg.type, opt=ch.opt||{};
        const o={responsive:true,maintainAspectRatio:false,
          plugins:{legend:{display:(type==='doughnut')||(ch.cfg.data.datasets.length>1),
            position:type==='doughnut'?'bottom':'top',labels:{boxWidth:12,font:{size:11}}},
            tooltip:{backgroundColor:'#1c1a16',padding:10,titleFont:{family:'Archivo'},bodyFont:{family:'Archivo'}}}};
        o.animation={duration:900,easing:'easeOutQuart'};
        o.animations={tension:{duration:1000,easing:'easeOutQuart'}};
        if(type==='bar'||type==='line'){
          o.indexAxis=opt.indexAxis||'x';
          o.scales={x:{grid:{display:false},ticks:{font:{size:11}}},
            y:{beginAtZero:true,grid:{color:'#e6dcc8'},ticks:{font:{size:11}}}};
          if(opt.scaleMax)o.scales[o.indexAxis==='y'?'x':'y'].max=opt.scaleMax;
        }
        chartInstances.push(new Chart(el,{type:type,data:ch.cfg.data,options:o}));
      });
    }

    function vizBlock(ch){
      return `<div class="viz"><h5>${ch.title}</h5><div class="chart-box"><canvas id="${ch.id}"></canvas></div>
        <p class="cap">${ch.cap}</p><div class="src">${ch.src}</div></div>`;
    }
    function tableBlock(t,accentInk){
      const head=t.head.map(h=>`<th>${h}</th>`).join('');
      const rows=t.rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('');
      return `<div class="viz" style="grid-column:1/-1"><table class="data"><caption>${t.cap}</caption>
        <thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table>
        <div class="src">Figures illustrative — verify &amp; cite: World Bank · UNDP · Freedom House · Transparency International</div></div>`;
    }

    function renderCountry(key){
      const c=COUNTRIES[key], el=document.getElementById('country');
      el.style.setProperty('--accent',c.accent);
      el.style.setProperty('--accent-ink','#fff');
      el.style.setProperty('--accent-soft',hexA(c.accent,.13));
      el.style.setProperty('--accent-glow',hexA(c.accent,.10));

      const policies=c.policies.map((p,i)=>`<div class="policy"><div class="pnum">POLICY 0${i+1}</div>
        <h4>${p.t}</h4><dl>
        <dt>Purpose</dt><dd>${p.purpose}</dd>
        <dt>Stakeholders</dt><dd>${p.stake}</dd>
        <dt>Outcomes</dt><dd>${p.out}</dd>
        <dt>Challenges</dt><dd>${p.chal}</dd></dl></div>`).join('');

      const idx=ORDER.indexOf(key);
      const prevKey=idx<=0?'home':ORDER[idx-1];
      const nextKey=idx>=ORDER.length-1?'synthesis':ORDER[idx+1];
      const label=k=>k==='home'?'Home':k==='synthesis'?'Synthesis Essay':COUNTRIES[k].name;

      el.innerHTML=`
      <div class="wrap">
        <header class="c-hero">
          <div class="crest">${c.crest}</div>
          <div class="flag">${c.flag}</div>
          <div style="margin-top:14px"><span class="c-tag">${c.tag}</span></div>
          <h1 class="c-name">${c.name.replace(c.emphasis,'<em>'+c.emphasis+'</em>')}</h1>
          <p class="c-lede">${c.lede}</p>
          <div class="c-meta">${c.meta.map(m=>`<div class="m"><b>${m.n}</b><span>${m.l}</span></div>`).join('')}</div>
        </header>

        <section class="section reveal">
          <div class="sec-head"><div class="sec-num">1</div><div><div class="sec-kicker">Section One</div><h2 class="sec-title">Political System &amp; Institutions</h2></div></div>
          <div class="prose">${c.political}</div>
          <div class="compare"><div class="lbl">◇ Comparison · ${c.compare1.c} — ${c.compare1.t}</div><p>${c.compare1.p}</p></div>
        </section>

        <section class="section reveal">
          <div class="sec-head"><div class="sec-num">2</div><div><div class="sec-kicker">Section Two</div><h2 class="sec-title">Political Culture &amp; Participation</h2></div></div>
          <div class="prose">${c.culture}</div>
          <div class="compare"><div class="lbl">◇ Comparison · ${c.compare2.c} — ${c.compare2.t}</div><p>${c.compare2.p}</p></div>
        </section>

        <section class="section reveal">
          <div class="sec-head"><div class="sec-num">3</div><div><div class="sec-kicker">Section Three</div><h2 class="sec-title">Public Policy Analysis</h2></div></div>
          <div class="policy-grid">${policies}</div>
          <div class="compare" style="margin-top:22px"><div class="lbl">◇ Cross-Country Policy Comparison</div><p>${c.policyCompare}</p></div>
        </section>

        <section class="section reveal">
          <div class="sec-head"><div class="sec-num">4</div><div><div class="sec-kicker">Section Four</div><h2 class="sec-title">Data Analysis</h2></div></div>
          <div class="viz-grid">${c.charts.map(vizBlock).join('')}${tableBlock(c.table)}</div>
        </section>

        <section class="section reveal">
          <div class="sec-head"><div class="sec-num">5</div><div><div class="sec-kicker">Section Five</div><h2 class="sec-title">Argument Essay</h2></div></div>
          <div class="essay">
            <div class="q">${c.essayQ}</div>
            <div class="body">${c.essay}</div>
            <div class="wc">Word count: ${c.essayWC} · references at least one other studied country</div>
          </div>
        </section>

        <section class="section reveal" style="border-bottom:none">
          <div class="sec-head"><div class="sec-num">6</div><div><div class="sec-kicker">Section Six</div><h2 class="sec-title">Reflection &amp; Global Connection</h2></div></div>
          <div class="reflect">
            <div class="gl">🌐</div>
            <div class="sec-kicker">${c.reflectionTitle}</div>
            <h3>Reflection</h3>
            ${c.reflection}
            <div class="global"><b>${c.global.b}</b><p>${c.global.t}</p></div>
          </div>
        </section>

        <div class="pager">
          <button onclick="go('${prevKey}')">← ${label(prevKey)}</button>
          <button onclick="go('${nextKey}')">${label(nextKey)} →</button>
        </div>
      </div>`;
      destroyCharts();
      renderCharts(c.charts);
      observeReveals();updateProgress();
    }

    /* ===================== SYNTHESIS ===================== */
    function renderSynthesis(){
      const el=document.getElementById('synthesis');
      destroyCharts();
      const hdi={china:.79,iran:.78,mexico:.78,nigeria:.55,russia:.82,uk:.94};
      const cpi={china:42,iran:24,mexico:31,nigeria:25,russia:26,uk:71};
      const gdpc={china:12500,iran:4400,mexico:11500,nigeria:2200,russia:13000,uk:49000};
      const turnout={china:0,iran:41,mexico:61,nigeria:27,russia:77,uk:60};
      const fh={china:9,iran:11,mexico:60,nigeria:43,russia:13,uk:91};
      const matrix=[
        ["Country","Regime Type","State Structure","Leadership Selection","Competitive Elections?","HDI","Freedom House"],
        ["China","Authoritarian (1-party)","Unitary","Internal Party selection","No","0.79","9 — Not Free"],
        ["Iran","Theocratic hybrid","Unitary","Vetted election + clerical","Limited / vetted","0.78","11 — Not Free"],
        ["Mexico","Presidential democracy","Federal","Direct election (6-yr)","Yes","0.78","60 — Partly Free"],
        ["Nigeria","Presidential democracy","Federal","Direct election + zoning","Yes","0.55","43 — Partly Free"],
        ["Russia","Authoritarian hybrid","Federal (centralized)","Managed election","No (no alternation)","0.82","13 — Not Free"],
        ["UK","Parliamentary democracy","Unitary (devolved)","Party majority in Commons","Yes","0.94","91 — Free"]
      ];
      const labels=ORDER.map(k=>COUNTRIES[k].name);
      const colors=ORDER.map(k=>PALETTE[k]);
      const charts=[
        {id:"sHDI",title:"Human Development Index (HDI)",cap:"Development tracks loosely with regime openness, but Russia shows an authoritarian state can still post a very high HDI — wealth and freedom are related but not identical.",src:"Illustrative · cf. UNDP",
          cfg:{type:"bar",data:{labels,datasets:[{label:"HDI",data:ORDER.map(k=>hdi[k]),backgroundColor:colors}]},opt:{scaleMax:1}}},
        {id:"sFH",title:"Freedom House Score (0–100)",cap:"The clearest divide in the data: the two liberal democracies and partly-free states sit far above the authoritarian and hybrid regimes.",src:"Illustrative · cf. Freedom House",
          cfg:{type:"bar",data:{labels,datasets:[{label:"Freedom (higher = freer)",data:ORDER.map(k=>fh[k]),backgroundColor:colors}]},opt:{scaleMax:100}}},
        {id:"sCPI",title:"Corruption Perceptions Index (0–100)",cap:"Cleaner government correlates with open, accountable institutions; the UK leads, while hybrid and developing states cluster low.",src:"Illustrative · cf. Transparency International",
          cfg:{type:"bar",data:{labels,datasets:[{label:"CPI (higher = cleaner)",data:ORDER.map(k=>cpi[k]),backgroundColor:colors}]},opt:{scaleMax:100}}},
        {id:"sGDP",title:"GDP per Capita (USD, illustrative)",cap:"Income spans an enormous range — from the developed UK to developing Nigeria — reminding us these six countries occupy very different points on the development ladder.",src:"Illustrative · cf. World Bank",
          cfg:{type:"bar",data:{labels,datasets:[{label:"GDP per capita (USD)",data:ORDER.map(k=>gdpc[k]),backgroundColor:colors}]}}}
      ];
      el.innerHTML=`
      <div class="wrap">
        <header class="synth-hero">
          <span class="c-tag">Collaborative Final Page</span>
          <h1 class="c-name">Global Issues &amp; <em>Synthesis</em></h1>
          <p class="c-lede">Patterns and trends across all six countries — and what they reveal about power, participation, and policy in the modern world.</p>
        </header>

        <section class="section reveal">
          <div class="sec-head"><div class="sec-num">▦</div><div><div class="sec-kicker">At a Glance</div><h2 class="sec-title">Comparative Matrix</h2></div></div>
          <div class="matrix-wrap"><table class="matrix"><thead><tr>${matrix[0].map(h=>`<th>${h}</th>`).join('')}</tr></thead>
            <tbody>${matrix.slice(1).map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
        </section>

        <section class="section reveal">
          <div class="sec-head"><div class="sec-num">📊</div><div><div class="sec-kicker">The Numbers</div><h2 class="sec-title">Cross-Country Data</h2></div></div>
          <div class="viz-grid">${charts.map(vizBlock).join('')}</div>
        </section>

        <section class="section reveal" style="border-bottom:none">
          <div class="sec-head"><div class="sec-num">✎</div><div><div class="sec-kicker">Synthesis Essay</div><h2 class="sec-title">Trends Across Six Nations</h2></div></div>
          <div class="essay">
            <div class="q">What do these six countries, taken together, reveal about how institutions shape freedom, participation, and the lives of citizens?</div>
            <div class="body">
            <p>Studying China, Iran, Mexico, Nigeria, Russia, and the United Kingdom side by side reveals that political systems are best understood not as isolated cases but as points along several connected spectrums. The clearest of these is the spectrum of regime type, running from the open liberal democracy of the United Kingdom, through the developing democracies of Mexico and Nigeria, to the hybrid regimes of Russia and Iran, and finally to the closed authoritarianism of China. Placing the countries on this spectrum exposes a central truth of comparative government: institutions, far more than leaders or culture alone, determine how power is acquired, used, and limited.</p>
            <p>A first major trend is the relationship between institutions and accountability. In the UK and Mexico, institutions such as competitive elections, independent electoral bodies, and free courts allow citizens to remove leaders and correct policy mistakes. In China and Russia, the institutions of accountability have been removed or hollowed out, concentrating power and the risk of error in a small, insulated elite. Iran occupies a revealing middle ground, holding real elections whose outcomes are capped by unelected clerics. The lesson is that the mere existence of elections or constitutions means little; what matters is whether those institutions allow genuine competition and real removal of those in power.</p>
            <p>A second trend concerns participation. Every country in this study has politically active citizens, but the channels available to them differ dramatically. British and Mexican citizens participate through voting, protest, and a free press that carry real weight. Nigerians participate enthusiastically through open, multiparty competition, but insecurity and corruption undermine the fairness of the process. Iranians and Russians, blocked from meaningful electoral choice, turn to riskier forms of participation such as mass protest, while Chinese citizens are confined to managed, non-threatening feedback. Participation, in other words, is nearly universal in desire but radically unequal in power.</p>
            <p>A third trend links institutions to development and governance quality. The data show that open, accountable systems tend to score higher on human development and lower on corruption — the UK leads on both. Yet the pattern is not perfect: Russia posts a very high HDI despite repression, and oil-rich Nigeria remains poor and corrupt despite open elections. These exceptions teach an important nuance: democratic institutions support good governance but do not guarantee it, and authoritarian states can deliver development while denying freedom.</p>
            <p>These patterns connect directly to the great global issues of our time. Globalization binds China's economy and Russia's energy to the world even as both resist political liberalization. Democratization appears neither inevitable nor irreversible, as Iran's resilient theocracy and concerns over backsliding in Mexico both show. Inequality and the resource curse shape Nigeria's struggle, while Brexit captures the global tension between integration and sovereignty. Across all six, a defining contest of the era is visible: the competition between authoritarian and democratic models for the future of global order.</p>
            <p>Ultimately, comparing these nations teaches humility and clarity at once. There is no single path to stability or prosperity, and democracies and autocracies alike face hard trade-offs between speed and accountability, unity and freedom, order and choice. But the comparison also makes one principle stand out: the design of a country's institutions is the single most powerful factor shaping whether its citizens are governed with their consent or merely in their name.</p>
            </div>
            <div class="wc">Cross-country synthesis · references all six studied countries</div>
          </div>
        </section>

        <div class="pager">
          <button onclick="go('uk')">← United Kingdom</button>
          <button onclick="go('home')">Return to the Globe →</button>
        </div>
      </div>`;
      renderCharts(charts);
      observeReveals();updateProgress();
    }

    /* ============================================================
       NAVIGATION
       ============================================================ */
    function go(key){
      document.querySelectorAll('.page').forEach(p=>p.classList.remove('show'));
      if(key==='home'){document.getElementById('home').classList.add('show');}
      else if(key==='synthesis'){renderSynthesis();document.getElementById('synthesis').classList.add('show');}
      else{renderCountry(key);document.getElementById('country').classList.add('show');}
      document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('active',b.dataset.nav===key));
      window.scrollTo(0,0);
      updateProgress();
      if(key==='home'&&window.__resizeGlobe)window.__resizeGlobe();
    }

    /* ============================================================
       STARFIELD
       ============================================================ */
    function initStars(){
      const cv=document.getElementById('starfield');const ctx=cv.getContext('2d');
      let w,h,stars=[],shooting=[],t=0,parX=0,parY=0,tgtX=0,tgtY=0;
      function build(){
        w=cv.width=cv.offsetWidth;h=cv.height=cv.offsetHeight;
        const count=Math.min(440,Math.floor(w*h/4000));stars=[];
        for(let i=0;i<count;i++){
          const depth=Math.random();
          stars.push({x:Math.random()*w,y:Math.random()*h,r:depth*1.5+0.25,
            base:0.22+depth*0.55,tw:Math.random()*6.28,sp:0.5+Math.random()*1.5,
            gold:Math.random()>0.86,depth});
        }
      }
      function spawn(){shooting.push({x:Math.random()*w,y:Math.random()*h*0.4,
        vx:-(2+Math.random()*3),vy:1.5+Math.random()*2,life:0,max:55+Math.random()*30});}
      function draw(){
        requestAnimationFrame(draw);t+=0.016;
        parX+=(tgtX-parX)*0.05;parY+=(tgtY-parY)*0.05;
        ctx.clearRect(0,0,w,h);
        for(const s of stars){
          const a=s.base*(0.55+0.45*Math.sin(t*s.sp+s.tw));
          const ox=parX*s.depth*16,oy=parY*s.depth*16;
          ctx.globalAlpha=Math.max(0,a);ctx.fillStyle=s.gold?'#e7c987':'#cdd8f0';
          ctx.beginPath();ctx.arc(s.x+ox,s.y+oy,s.r,0,7);ctx.fill();
          if(s.r>1.15){ctx.globalAlpha=a*0.22;ctx.beginPath();ctx.arc(s.x+ox,s.y+oy,s.r*2.6,0,7);ctx.fill();}
        }
        if(Math.random()<0.004&&shooting.length<2)spawn();
        for(let i=shooting.length-1;i>=0;i--){
          const m=shooting[i];m.life++;m.x+=m.vx;m.y+=m.vy;const k=1-m.life/m.max;
          if(k<=0){shooting.splice(i,1);continue;}
          const g=ctx.createLinearGradient(m.x,m.y,m.x-m.vx*8,m.y-m.vy*8);
          g.addColorStop(0,'rgba(231,201,135,'+k.toFixed(2)+')');g.addColorStop(1,'rgba(231,201,135,0)');
          ctx.globalAlpha=1;ctx.strokeStyle=g;ctx.lineWidth=2;
          ctx.beginPath();ctx.moveTo(m.x,m.y);ctx.lineTo(m.x-m.vx*8,m.y-m.vy*8);ctx.stroke();
        }
        ctx.globalAlpha=1;
      }
      build();draw();window.addEventListener('resize',build);
      const home=document.getElementById('home');
      if(home)home.addEventListener('mousemove',e=>{tgtX=(e.clientX/window.innerWidth-0.5)*2;tgtY=(e.clientY/window.innerHeight-0.5)*2;});
    }

    /* ============================================================
       3D GLOBE (three.js r128, custom drag controls)
       ============================================================ */
    function initGlobe(){
      const canvas=document.getElementById('globe-canvas');
      const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
      renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
      const scene=new THREE.Scene();
      const camera=new THREE.PerspectiveCamera(45,1,0.1,100);
      camera.position.set(0,0,6.2);

      const globe=new THREE.Group();scene.add(globe);
      const R=2;

      // soft radial glow helper (pins + arc pulses)
      function glowSprite(rgba,size){
        const cv=document.createElement('canvas');cv.width=cv.height=128;
        const x=cv.getContext('2d');const g=x.createRadialGradient(64,64,0,64,64,64);
        g.addColorStop(0,rgba);g.addColorStop(0.3,rgba);g.addColorStop(1,'rgba(0,0,0,0)');
        x.fillStyle=g;x.beginPath();x.arc(64,64,64,0,7);x.fill();
        const tex=new THREE.CanvasTexture(cv);
        const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending}));
        sp.scale.set(size,size,1);return sp;
      }
      function roundRect(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}

      // ocean sphere — matte (no specular hotspot)
      const sphere=new THREE.Mesh(new THREE.SphereGeometry(R,72,72),
        new THREE.MeshLambertMaterial({color:0x12386a,emissive:0x06152f}));
      globe.add(sphere);

      // lat/long grid — bold + fine layers
      const grid=new THREE.LineSegments(
        new THREE.WireframeGeometry(new THREE.SphereGeometry(R*1.004,24,16)),
        new THREE.LineBasicMaterial({color:0x4f7fc0,transparent:true,opacity:0.30}));
      globe.add(grid);
      const grid2=new THREE.LineSegments(
        new THREE.WireframeGeometry(new THREE.SphereGeometry(R*1.0015,48,28)),
        new THREE.LineBasicMaterial({color:0x2a4f86,transparent:true,opacity:0.12}));
      globe.add(grid2);

      // layered atmosphere (fresnel-like rim glow)
      const atmoIn=new THREE.Mesh(new THREE.SphereGeometry(R*1.045,48,48),
        new THREE.MeshBasicMaterial({color:0x4f9bff,transparent:true,opacity:0.16,side:THREE.BackSide,blending:THREE.AdditiveBlending}));
      scene.add(atmoIn);
      const atmoOut=new THREE.Mesh(new THREE.SphereGeometry(R*1.24,48,48),
        new THREE.MeshBasicMaterial({color:0x2f6bd6,transparent:true,opacity:0.10,side:THREE.BackSide,blending:THREE.AdditiveBlending}));
      scene.add(atmoOut);

      // lights
      scene.add(new THREE.AmbientLight(0x8fb0ff,0.72));
      const dir=new THREE.DirectionalLight(0xeaf2ff,0.8);dir.position.set(5,3,5);scene.add(dir);
      const rim=new THREE.DirectionalLight(0xffd27f,0.45);rim.position.set(-5,-2,-3);scene.add(rim);

      function latLon(lat,lon,r){
        const phi=(90-lat)*Math.PI/180, theta=(lon+180)*Math.PI/180;
        return new THREE.Vector3(-r*Math.sin(phi)*Math.cos(theta), r*Math.cos(phi), r*Math.sin(phi)*Math.sin(theta));
      }
      function labelSprite(text,color){
        const cv=document.createElement('canvas');cv.width=512;cv.height=128;
        const x=cv.getContext('2d');x.font='700 58px Archivo, sans-serif';
        x.textAlign='center';x.textBaseline='middle';
        const tw=x.measureText(text).width,pad=36,bw=tw+pad*2,bh=84,bx=(cv.width-bw)/2,by=(cv.height-bh)/2;
        x.fillStyle='rgba(7,11,22,0.58)';roundRect(x,bx,by,bw,bh,bh/2);x.fill();
        x.lineWidth=3;x.strokeStyle=color;roundRect(x,bx,by,bw,bh,bh/2);x.stroke();
        x.fillStyle='#ffffff';x.shadowColor=color;x.shadowBlur=14;
        x.fillText(text,cv.width/2,cv.height/2+2);
        const tex=new THREE.CanvasTexture(cv);tex.minFilter=THREE.LinearFilter;
        const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthTest:false,depthWrite:false}));
        sp.scale.set(1.6,0.4,1);return sp;
      }

      const pins=[];
      ORDER.forEach(key=>{
        const c=COUNTRIES[key];const col=new THREE.Color(PALETTE[key]);
        const pos=latLon(c.coords.lat,c.coords.lon,R*1.015);
        const pin=new THREE.Mesh(new THREE.SphereGeometry(0.055,18,18),
          new THREE.MeshBasicMaterial({color:col}));
        pin.position.copy(pos);pin.userData.country=key;globe.add(pin);
        // soft luminous glow
        const glow=glowSprite(hexA(PALETTE[key],0.95),0.5);glow.position.copy(pos);globe.add(glow);
        // thin stem
        const outer=latLon(c.coords.lat,c.coords.lon,R*1.13);
        const stem=new THREE.Mesh(new THREE.CylinderGeometry(0.006,0.006,0.42,6),
          new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0.5}));
        stem.position.copy(pos.clone().add(outer).multiplyScalar(0.5));
        stem.lookAt(outer);stem.rotateX(Math.PI/2);globe.add(stem);
        // label
        const lab=labelSprite(c.name.replace('United Kingdom','UK'),PALETTE[key]);
        lab.position.copy(latLon(c.coords.lat,c.coords.lon,R*1.3));globe.add(lab);
        pins.push({pin,glow});
      });

      // glowing great-circle arcs linking the nations, with traveling light pulses
      const arcs=[];
      function addArc(aKey,bKey){
        const a=COUNTRIES[aKey].coords,b=COUNTRIES[bKey].coords;
        const v0=latLon(a.lat,a.lon,R).normalize(),v1=latLon(b.lat,b.lon,R).normalize();
        const ang=v0.angleTo(v1);if(ang<0.001)return;
        const seg=72,pts=[];
        for(let i=0;i<=seg;i++){
          const tt=i/seg;
          const s=Math.sin((1-tt)*ang)/Math.sin(ang),e=Math.sin(tt*ang)/Math.sin(ang);
          const p=v0.clone().multiplyScalar(s).add(v1.clone().multiplyScalar(e));
          p.multiplyScalar(R*(1+0.28*Math.sin(Math.PI*tt)));
          pts.push(p);
        }
        const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),
          new THREE.LineBasicMaterial({color:0xe7c987,transparent:true,opacity:0.3,blending:THREE.AdditiveBlending}));
        globe.add(line);
        const pulse=glowSprite('rgba(255,238,200,0.95)',0.32);globe.add(pulse);
        arcs.push({pts,line,pulse,t:Math.random(),speed:0.0016+Math.random()*0.0016});
      }
      for(let i=0;i<ORDER.length;i++){addArc(ORDER[i],ORDER[(i+1)%ORDER.length]);}

      // generous, invisible click targets around each pin (easy to hit)
      const hits=[];
      ORDER.forEach(key=>{
        const c=COUNTRIES[key];
        const hm=new THREE.Mesh(new THREE.SphereGeometry(0.18,12,12),
          new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));
        hm.position.copy(latLon(c.coords.lat,c.coords.lon,R*1.015));
        hm.userData.country=key;globe.add(hm);hits.push(hm);
      });

      // controls
      let rotX=0.2,rotY=0,velX=0,velY=0,dragging=false,moved=0,px=0,py=0,lastInteract=0;
      const ray=new THREE.Raycaster(),mouse=new THREE.Vector2();
      function hitAt(p){
        mouse.x=(p.x/canvas.clientWidth)*2-1;mouse.y=-(p.y/canvas.clientHeight)*2+1;
        ray.setFromCamera(mouse,camera);
        return ray.intersectObjects(hits);
      }
      function down(e){dragging=true;moved=0;velX=0;velY=0;lastInteract=performance.now();const p=pt(e);px=p.x;py=p.y;}
      function move(e){
        const p=pt(e);
        if(dragging){const dx=p.x-px,dy=p.y-py;moved+=Math.abs(dx)+Math.abs(dy);
          velY=dx*0.005;velX=dy*0.005;rotY+=velY;rotX+=velX;
          rotX=Math.max(-1.0,Math.min(1.0,rotX));px=p.x;py=p.y;lastInteract=performance.now();}
        else{canvas.style.cursor=hitAt(p).length?'pointer':'grab';}
      }
      function up(e){
        if(dragging&&moved<14){
          const hit=hitAt(pt(e));
          if(hit.length)go(hit[0].object.userData.country);
        }
        dragging=false;lastInteract=performance.now();
      }
      function pt(e){const r=canvas.getBoundingClientRect();const t=e.touches&&e.touches[0]||e.changedTouches&&e.changedTouches[0]||e;return{x:t.clientX-r.left,y:t.clientY-r.top};}
      canvas.addEventListener('mousedown',down);window.addEventListener('mousemove',move);window.addEventListener('mouseup',up);
      canvas.addEventListener('touchstart',e=>{down(e);},{passive:true});
      canvas.addEventListener('touchmove',e=>{move(e);},{passive:true});
      canvas.addEventListener('touchend',up);

      function resize(){const w=canvas.offsetWidth,h=canvas.offsetHeight;
        renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
      window.__resizeGlobe=resize;window.addEventListener('resize',resize);resize();

      let t=0;
      (function loop(){
        requestAnimationFrame(loop);t+=0.016;
        if(!dragging){
          rotY+=velY;rotX+=velX;velY*=0.92;velX*=0.92;
          if(performance.now()-lastInteract>2600)rotY+=0.0009; // slow idle drift, paused while you aim
        }
        rotX=Math.max(-1.0,Math.min(1.0,rotX));
        globe.rotation.y=rotY;globe.rotation.x=rotX;
        const s=1+Math.sin(t*2.6)*0.14;
        pins.forEach(o=>{o.pin.scale.setScalar(s);o.glow.scale.setScalar(0.5*(0.85+0.25*Math.sin(t*2.6)));});
        arcs.forEach(a=>{a.t+=a.speed;if(a.t>1)a.t-=1;
          const f=a.t*(a.pts.length-1),i0=Math.floor(f),i1=Math.min(a.pts.length-1,i0+1);
          a.pulse.position.lerpVectors(a.pts[i0],a.pts[i1],f-i0);
          a.line.material.opacity=0.20+0.14*Math.sin(t*1.4+a.t*6);});
        renderer.render(scene,camera);
      })();
    }

    /* ============================================================
       INIT
       ============================================================ */
    function buildFallback(){
      const f=document.getElementById('globeFallback');
      f.innerHTML=ORDER.map(k=>`<button onclick="go('${k}')">${COUNTRIES[k].flag} ${COUNTRIES[k].name}</button>`).join('')
        +`<button onclick="go('synthesis')">▦ Synthesis</button>`;
    }
    function __init(){
      buildFallback();
      window.addEventListener('scroll',updateProgress,{passive:true});
      updateProgress();
      try{initStars();}catch(e){}
      try{initGlobe();}catch(e){console.warn('WebGL globe unavailable, using country menu.',e);
        document.querySelector('.home-hint').innerHTML='<span class="dot"></span> Select a country below';}
    }

      window.go = go;
      __init();
  }, []);

  return (
    <>
      <div id="progress"></div>
      <nav id="nav">
        <div className="brand" onClick={() => window.go && window.go('home')}>
          <span className="orb"></span> THE ATLAS PROJECT
        </div>
        <button data-nav="home" onClick={() => window.go('home')}>Home</button>
        <button data-nav="china" onClick={() => window.go('china')}>China</button>
        <button data-nav="iran" onClick={() => window.go('iran')}>Iran</button>
        <button data-nav="mexico" onClick={() => window.go('mexico')}>Mexico</button>
        <button data-nav="nigeria" onClick={() => window.go('nigeria')}>Nigeria</button>
        <button data-nav="russia" onClick={() => window.go('russia')}>Russia</button>
        <button data-nav="uk" onClick={() => window.go('uk')}>UK</button>
        <button data-nav="synthesis" onClick={() => window.go('synthesis')}>Synthesis</button>
      </nav>

      {/* HOME */}
      <section id="home" className="page show">
        <div id="globe-wrap">
          <canvas id="starfield"></canvas>
          <canvas id="globe-canvas"></canvas>
          <div className="home-overlay">
            <div className="home-kicker">A Comparative Government Atlas</div>
            <h1 className="home-title">Six Nations,<br /><em>One World</em></h1>
            <p className="home-sub">Spin the globe and select a country to explore its institutions, culture, policies, and data &mdash; or compare them all in the synthesis.</p>
          </div>
          <div className="home-bottom">
            <div className="home-hint"><span className="dot"></span> Drag to spin &nbsp;&middot;&nbsp; Click a glowing marker</div>
            <div className="globe-fallback" id="globeFallback"></div>
          </div>
        </div>
        <div className="mission-band">
          <div className="inner">
            <h3>Mission Statement</h3>
            <p>This website is a comparative study of six contemporary political systems &mdash; authoritarian, theocratic, hybrid, and democratic. Our purpose is to apply core concepts of comparative government &mdash; <em>state, regime, government, sovereignty, legitimacy,</em> and <em>political participation</em> &mdash; to understand how institutions shape the lives of citizens and the policies of nations. By placing these countries side by side, we reveal the patterns and trade-offs that define political power across the modern world.</p>
            <div className="team">
              <span className="by">Prepared by</span>
              <span className="name">Mason Dee</span>
              <span className="name">Asher Berenson</span>
              <span className="name">Shay Patel</span>
              <span className="name">Alexander Wojtanowski</span>
              <span className="course">Comparative Government &amp; Politics</span>
            </div>
          </div>
        </div>
      </section>

      {/* COUNTRY + SYNTHESIS pages render here */}
      <section id="country" className="page content"></section>
      <section id="synthesis" className="page content"></section>
    </>
  );
}

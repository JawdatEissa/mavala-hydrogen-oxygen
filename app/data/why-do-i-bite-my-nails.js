/**
 * Content for /blog/why-do-i-bite-my-nails and its French twin.
 *
 * WHY THIS PAGE EXISTS
 * --------------------
 * This is Phase 2.1 of docs/CONTENT-PLAN-2026-H2.md — "The Psychology of Nail
 * Biting: Why It Is a Reflex, Not a Choice" — the last unshipped piece of the
 * nail-biting pillar, and the pillar is the cluster that demonstrably works.
 * The 2026-09-04 GSC pass recorded 302 non-brand queries on the Mavala Stop
 * PDP alone, up from zero in July. The cluster now has a protocol page, a
 * parent's page and an evaluation page. It has no page for the question
 * people ask *first*.
 *
 * The 09-04 pass also surfaced the query set this page answers, sitting on a
 * product page that structurally cannot answer it: "is nail biting a sign of
 * ocd", "anxiety biting nails", "why do i bite my nails", "nail biting
 * medicine". A PDP is the wrong destination for a why question, and a visitor
 * asking it is two steps away from buying anything.
 *
 * KEYWORD ASSIGNMENT — the guardrail, tightened
 * This is the fourth nail-biting page, so the boundary has to be sharper than
 * it was for the third. The refinement, which extends the table in
 * `SEO-GEO-PASS-2026-09-04.md`:
 *
 *   /products/mavala-stop              commercial — bitter nail polish
 *   /nail-concern/bitten-nail          the NAIL — what a bitten nail is, the
 *                                      damage, onychophagia as a nail state
 *   /blog/stop-nail-biting-plan        the protocol — how to stop, 33 days
 *   /blog/nail-biting-in-children      the parent's decision — age, safety
 *   /blog/do-bitter-nail-polishes-work evaluation — does it work, most bitter
 *   THIS PAGE  /blog/why-do-i-bite-my-nails
 *                                      the BEHAVIOUR — why the person does
 *                                      it, boredom vs anxiety, whether it
 *                                      means OCD, why willpower fails
 *
 * The concern page and this page both touch "onychophagia". The split that
 * keeps them apart: the concern page describes the nail, this page describes
 * the person. If a section here starts listing what bitten nails look like,
 * it has crossed the line. If it starts giving the 33-day protocol, it has
 * crossed a different one.
 *
 * THE EDITORIAL RULE
 * Same as the rest of the cluster: the honest answer is the rankable one.
 * The honest answer here corrects the single most widespread belief in the
 * category — that nail biting means anxiety, or means OCD. The literature
 * does not support that as a general claim, and saying so plainly is both
 * more accurate and more useful to the reader, who has usually been told
 * otherwise and has drawn conclusions about themselves from it.
 *
 * SOURCED CLAIMS — every figure below traces to the 2022 review in the
 * International Journal of Environmental Research and Public Health
 * ("Update on Diagnosis and Management of Onychophagia and Onychotillomania",
 * IJERPH 19(6):3392) or to the TLC Foundation for BFRBs:
 *   - Up to 45% of children between about 10 and puberty bite their nails.
 *   - 20-30% of the general population, by the TLC Foundation's estimate,
 *     with published estimates ranging 12-44%.
 *   - DSM-5 places it under "Other Specified Obsessive-Compulsive and Related
 *     Disorders" as a body-focused repetitive behaviour.
 *   - One study found only about 25% of nail biters had a comorbid OCD or
 *     anxiety disorder, with OCD at 3.1% — comparable to the general
 *     population. This is the correction the page is built on.
 *   - Situational data: biting was most frequent when subjects were alone
 *     (6.48 times) and under academic demand (3.15), and fell sharply during
 *     social interaction and visible disapproval.
 *   - Habit reversal training: post-treatment nail length 12.1 mm vs 8.8 mm
 *     for placebo; one trial reported a 99% reduction in episodes against
 *     60% for negative practice.
 *   - Complications: incisor wear, malocclusion, apical root resorption and
 *     TMJ dysfunction; acute paronychia from inoculating mouth bacteria into
 *     the finger.
 *
 * CONSTRAINTS
 *   - This page describes research. It does not diagnose, and it must not
 *     read as if it does. Anything that sounds clinical points to a clinician.
 *   - Do not present MAVALA Stop as a treatment for a psychiatric condition.
 *     It supplies the noticing. That is the whole of its role here.
 *   - Do not state figures the sources above do not carry, and do not round
 *     them up.
 *   - No efficacy guarantee, anywhere, in any form.
 *   - A nail takes about six months to grow out completely. Same figure as
 *     the other five guides.
 */

export const WHYBITE_META = {
  slug: 'why-do-i-bite-my-nails',
  path: '/blog/why-do-i-bite-my-nails',
  frPath: '/fr-ca/blog/why-do-i-bite-my-nails',
  datePublished: '2026-09-19',
  dateModified: '2026-09-19',
  displayDate: 'SEPTEMBER 19, 2026',
  displayDateFr: '19 SEPTEMBRE 2026',
  author: 'MAVALA Canada',
  image: '/images/blog/why-do-i-bite-my-nails/why-do-i-bite-my-nails.jpg',
  tags: ['NAIL CARE', 'NAIL BITING', 'GUIDE'],
  tagsFr: ['SOINS DES ONGLES', 'ONGLES RONGÉS', 'GUIDE'],
  readingTime: 10,
};

export const WHYBITE_PRODUCT_HANDLES = ['mavala-stop', 'mavala-stop-pen'];

export const WHYBITE_SEO = {
  en: {
    title: 'Why Do I Bite My Nails? What the Research Says | MAVALA',
    description:
      'Nail biting is a reflex, not a decision — and usually not a sign of anxiety or OCD. What the research says about why it happens, and what stops it.',
    h1: 'Why You Bite Your Nails: A Reflex, Not a Choice',
    ogType: 'article',
  },
  fr: {
    title: 'Pourquoi je me ronge les ongles ? | MAVALA',
    description:
      "Se ronger les ongles est un réflexe, pas une décision — et rarement un signe d'anxiété ou de TOC. Ce que dit la recherche, et ce qui fait vraiment arrêter.",
    h1: 'Pourquoi vous vous rongez les ongles : un réflexe, pas un choix',
    ogType: 'article',
  },
};

export const WHYBITE_ANSWER = {
  en: 'Because by the time you notice, it has already happened. Nail biting is an automatic behaviour — a movement that runs without a decision being made, cued by a situation rather than by a feeling, which is why almost everyone who does it already knows they do it and already wants to stop. The most common explanation you will have heard, that it means you are anxious, is only sometimes true: one study of nail biters found around a quarter had a diagnosable anxiety disorder or OCD, with OCD itself at about 3%, no higher than in the general population. Boredom and concentration account for at least as much of it as stress does. That matters practically, because it changes what works: you cannot decide your way out of something you have not yet noticed, and the approaches with evidence behind them all begin by making the movement noticeable.',
  fr: "Parce qu'au moment où vous le remarquez, c'est déjà fait. Se ronger les ongles est un comportement automatique — un mouvement qui se déclenche sans décision, appelé par une situation plutôt que par une émotion : d'où le fait que presque tous ceux qui le font le savent déjà et veulent déjà arrêter. L'explication la plus répandue, celle qui en fait un signe d'anxiété, n'est vraie que parfois : une étude a trouvé qu'environ un quart des personnes concernées présentaient un trouble anxieux ou un TOC diagnosticable, le TOC lui-même autour de 3 %, soit pas plus que dans la population générale. L'ennui et la concentration y sont pour au moins autant que le stress. Ça compte concrètement, parce que ça change ce qui fonctionne : on ne peut pas décider d'arrêter ce qu'on n'a pas encore remarqué, et toutes les approches qui ont des preuves derrière elles commencent par rendre le mouvement perceptible.",
};

export const WHYBITE_CONTENT = {
  en: {
    kicker: 'What the research says',
    coverAlt: 'Hands at rest, nails short from habitual biting.',
    productIntro:
      'What we make, and the narrow job it does in all of this.',
    faqHeading: 'The questions behind the question',
    sections: [
      {
        heading: 'It is a behaviour, and it has a name',
        paragraphs: [
          'Nail biting is common enough to be unremarkable and persistent enough to be miserable. Up to 45% of children between roughly ten and puberty bite their nails, and the TLC Foundation for Body-Focused Repetitive Behaviors puts chronic nail biting at 20–30% of the general population, with published estimates ranging anywhere from 12% to 44% depending on how the question is asked.',
          'Clinically it is called onychophagia, and it belongs to a group of behaviours — hair pulling, skin picking, cheek biting — collectively called body-focused repetitive behaviours. DSM-5 files them under "Other Specified Obsessive-Compulsive and Related Disorders," which is the source of a great deal of confusion, and which we will come back to, because the filing is not the diagnosis most people assume it to be.',
          'What makes something a BFRB rather than a habit is not the behaviour itself but its consequences: repeated attempts to stop that do not succeed, and real distress or damage. Somebody who chews a nail occasionally when a film gets tense is not in this category. Somebody who has tried to stop four times, who hides their hands, and who has torn skin at the sides of the nails is.',
        ],
      },
      {
        heading: 'The anxiety story is mostly wrong',
        paragraphs: [
          'Almost everyone who bites their nails has been told at some point that it means they are anxious. It is worth knowing that the research does not support this as a general explanation.',
          'A study of nail biters found that only about 25% had a comorbid anxiety disorder or OCD. OCD specifically ran at around 3.1% — which is roughly its prevalence in the general population, meaning nail biting on its own says close to nothing about whether somebody has it. The DSM-5 filing under obsessive-compulsive and related disorders describes a family resemblance in how these behaviours work, not a claim that everyone who does them has OCD.',
          'Stress is real and it does drive biting for plenty of people. But framing the behaviour as an anxiety symptom does two unhelpful things. It sends people looking for an emotional cause that may not be there, and it makes the behaviour feel like a verdict on their mental health rather than a motor habit that got established and stayed. Plenty of nail biters are not especially anxious people. They are people whose hands learned a movement.',
        ],
        note: 'None of this rules anything out for any individual. If the biting comes with rising tension beforehand and relief afterwards, is hard to stop even once noticed, or continues past pain, that is a pattern worth taking to a doctor or a therapist — and a cosmetic product is not the answer to it.',
      },
      {
        heading: 'What actually triggers it: the situation, not the feeling',
        paragraphs: [
          'The most useful finding in this literature is unglamorous. When researchers tracked when students actually bit their nails, the behaviour clustered around being alone — the highest frequency by a wide margin — and around academic demand. It fell sharply during social interaction, and fell further when somebody visibly disapproved.',
          'Read that again as a description of a trigger, because it is not describing an emotion. It is describing a situation: unobserved, and occupied. Alone at a desk. Alone in a car. Alone in front of a screen at eleven at night. The hand comes up because nothing is watching and something else has your attention.',
          'This is why "I bite when I am stressed" and "I bite when I am bored" are both true and not in conflict. Understimulation and overstimulation produce the same movement, because the movement is not about the feeling at all — it is a piece of self-regulation that runs in the background whenever attention is elsewhere. The biting is what the hands do when nobody, including you, is paying attention to them.',
        ],
      },
      {
        heading: 'Why deciding to stop does not work',
        paragraphs: [
          'Here is the mechanical problem, and it is the whole reason willpower has such a poor record against this.',
          'A conscious decision is available at the moment you notice something. An automatic behaviour, by definition, has already begun before that moment arrives. By the time the thought "I am biting my nails again" is available to you, the hand is at the mouth and a nail is already shorter. You are not deciding whether to bite; you are reacting to having bitten. Resolve applies to the wrong end of the sequence.',
          'That is also why the familiar advice is so useless in practice. "Just stop" asks for a decision at a moment when no decision is on offer. "Keep your nails short" removes the surface but not the movement, and people bite skin instead. Sitting on your hands works while you remember, which is to say while you are watching, which is exactly the condition under which you were not going to bite anyway.',
          'What all the approaches that do work have in common is that they attack the noticing rather than the deciding. They move the moment of awareness earlier, from after the bite to during or before it, and only then does a choice actually exist.',
        ],
      },
      {
        heading: 'What has evidence behind it',
        intro:
          'Three approaches, in descending order of how much published support they carry.',
        table: {
          columns: ['Approach', 'What is known about it'],
          rows: [
            [
              'Habit reversal training',
              'The best-supported approach by some distance, and it is a behavioural method rather than a product. It has three parts: learning to catch the movement early, substituting a competing action the hand cannot do at the same time as biting, and arranging some support around it. In trials, nail length after treatment was around 12.1 mm against 8.8 mm for placebo, and one study reported a 99% reduction in biting episodes against 60% for a comparison technique. A therapist trained in it is the fastest route; the method is also documented well enough to be worked through independently.',
            ],
            [
              'A bitter deterrent',
              'Supplies the noticing, immediately and without you having to remember anything. The taste arrives the instant a nail reaches the mouth, which moves the moment of awareness to exactly where it needs to be. That is a narrow job, and it is a real one — most people cannot catch an automatic movement by intending to. It does not address why the habit exists, so it works best on ordinary absent-minded biting and works poorly when something else is driving it.',
            ],
            [
              'Medication',
              'Limited evidence and not a first step. N-acetylcysteine showed modest improvement at one month in one study; tricyclic antidepressants showed efficacy but with a 44% dropout rate, which tells you what taking them for this is like. Mentioned here only because "nail biting medicine" is a common search, and the honest answer is that there is no established drug treatment for nail biting.',
            ],
          ],
        },
        note: 'Combining the first two is the sensible default for most adults: the deterrent provides the awareness that habit reversal needs in order to have something to work on.',
      },
      {
        heading: 'What it is costing, which is the reason to bother',
        paragraphs: [
          'Most people who bite their nails frame it as a cosmetic problem and a source of embarrassment. Those are real, and there are two less obvious costs worth knowing about, neither of which is a scare tactic.',
          'The first is dental. Habitual nail biting is associated with wear on the incisors, with malocclusion, with apical root resorption, and with temporomandibular joint dysfunction. These are the documented consequences of using front teeth for something they were not designed for, several thousand times.',
          'The second is infection. Acute paronychia — the painful, swollen infection at the side of a nail — typically comes from inoculating bacteria from the mouth into broken skin on the finger, which is precisely what biting does. It is the most common complication and the one most likely to send somebody to a doctor.',
          'Neither of these is a reason to panic, and neither is a reason to feel worse about a behaviour that already carries plenty of shame. They are the reason it is worth putting real effort into rather than resolving again in January.',
        ],
      },
      {
        heading: 'Where to start this week',
        intro:
          'Four things, in this order, none of which require deciding to stop.',
        steps: [
          {
            name: 'Find out when you actually do it',
            text: 'For three days, note the situation each time you catch yourself — not the emotion, the situation. Alone at a desk, in the car, watching something, on the phone. Most people find two or three settings account for nearly all of it, and the pattern is usually more specific and more boring than they expected. You cannot intervene on a habit you have not located.',
          },
          {
            name: 'Make the movement noticeable',
            text: 'This is the step the research keeps pointing at. A bitter polish does it chemically and without effort on your part, which is why it is the common starting point; a well-placed reminder or a physical marker on the hand can do it too, though both rely on you remembering to set them up. The goal is not to stop the hand. It is to know that the hand has moved.',
          },
          {
            name: 'Give the hand something else to do in those situations',
            text: 'A competing response is the core of habit reversal: something the hand cannot do while also biting, held for a minute or so when the urge arrives. A clenched fist, a hand flat on a leg, an object to hold. It sounds trivial and it is the part with the strongest evidence behind it.',
          },
          {
            name: 'Repair the nails at the same time, and be patient about it',
            text: 'Visible improvement is what sustains people through the hard fortnight, and bitten nails take a while to look normal — a nail takes about six months to grow out completely, so the hands will lag well behind the habit. Running a hardener or a nourishing cream alongside gives you something to see in the meantime.',
          },
        ],
      },
      {
        heading: 'What MAVALA makes, and what it does not do',
        items: [
          {
            anchor: 'Mavala Stop bitter nail polish',
            handle: 'mavala-stop',
            text: 'A clear lacquer with a bitter taste, applied every second day. Its entire role in the above is the second step: it makes the movement noticeable at the moment it happens. It is a cosmetic product, not a medicine, it does not treat a condition, and it does not address why the habit exists. Dries clear and without a shine, wearable over coloured polish, suitable from age 3, free from formaldehyde, phthalates, SLS, parabens and fragrance.',
          },
          {
            anchor: 'Mavala Stop Pen',
            handle: 'mavala-stop-pen',
            text: 'The same formula in a pen. Easier to carry, and easier to use on the skin at the side of the nail — which matters if you pick as well as bite.',
          },
          {
            anchor: 'the 33-day plan',
            handle: 'plan',
            path: '/blog/stop-nail-biting-plan',
            text: 'This page is the why. That one is the how: the full protocol week by week, what to expect, and what to do about a relapse.',
          },
          {
            anchor: 'do bitter nail polishes actually work?',
            handle: 'evaluation',
            path: '/blog/do-bitter-nail-polishes-work',
            text: 'The honest evaluation, including the four things worth judging one on and the situations where it is the wrong tool.',
          },
          {
            anchor: 'nail biting in children, by age',
            handle: 'children',
            path: '/blog/nail-biting-in-children',
            text: 'If the person biting is a child, the decision is a different one. What is normal at each age, why the floor is 3, and how to raise it without it becoming a punishment.',
          },
        ],
      },
    ],
  },

  fr: {
    kicker: 'Ce que dit la recherche',
    coverAlt: 'Mains au repos, ongles courts à force d’être rongés.',
    productIntro:
      'Ce que nous fabriquons, et le rôle étroit que ça joue là-dedans.',
    faqHeading: 'Les questions derrière la question',
    sections: [
      {
        heading: 'C’est un comportement, et il a un nom',
        paragraphs: [
          "Se ronger les ongles est assez répandu pour passer inaperçu et assez tenace pour gâcher la vie. Jusqu'à 45 % des enfants entre une dizaine d'années et la puberté se rongent les ongles, et la TLC Foundation for Body-Focused Repetitive Behaviors situe le rongement chronique entre 20 et 30 % de la population générale, les estimations publiées allant de 12 à 44 % selon la façon dont la question est posée.",
          "Sur le plan clinique, cela s'appelle l'onychophagie, et cela appartient à un groupe de comportements — arrachage de cheveux, grattage de la peau, morsure des joues — qu'on appelle comportements répétitifs centrés sur le corps. Le DSM-5 les classe sous « autres troubles obsessionnels-compulsifs et apparentés spécifiés », ce qui est la source d'énormément de confusion, et sur quoi nous reviendrons, parce que ce classement n'est pas le diagnostic que la plupart des gens y lisent.",
          "Ce qui fait d'un geste un comportement de cette famille plutôt qu'une habitude, ce n'est pas le geste lui-même mais ses conséquences : des tentatives d'arrêt répétées et infructueuses, et une véritable détresse ou de véritables dégâts. Quelqu'un qui mordille un ongle de temps en temps quand un film devient tendu n'entre pas dans cette catégorie. Quelqu'un qui a essayé d'arrêter quatre fois, qui cache ses mains et qui a la peau déchirée sur les côtés des ongles, oui.",
        ],
      },
      {
        heading: "L'explication par l'anxiété est le plus souvent fausse",
        paragraphs: [
          "Presque toutes les personnes qui se rongent les ongles se sont entendu dire, à un moment, que c'était un signe d'anxiété. Il vaut la peine de savoir que la recherche n'appuie pas cette explication à titre général.",
          "Une étude portant sur des personnes qui se rongent les ongles a trouvé qu'environ 25 % seulement présentaient un trouble anxieux ou un TOC associé. Le TOC proprement dit tournait autour de 3,1 % — soit à peu près sa prévalence dans la population générale : se ronger les ongles ne dit donc pratiquement rien sur la présence d'un TOC. Le classement du DSM-5 décrit un air de famille dans le fonctionnement de ces comportements, pas l'affirmation que tous ceux qui les ont souffrent d'un TOC.",
          "Le stress existe, et il déclenche bel et bien le rongement chez beaucoup de gens. Mais présenter ce comportement comme un symptôme d'anxiété a deux effets fâcheux. Ça envoie chercher une cause émotionnelle qui n'est peut-être pas là, et ça transforme le geste en verdict sur sa santé mentale plutôt qu'en habitude motrice installée et restée. Beaucoup de personnes qui se rongent les ongles ne sont pas particulièrement anxieuses. Ce sont des personnes dont les mains ont appris un mouvement.",
        ],
        note: "Rien de tout cela n'écarte quoi que ce soit dans un cas particulier. Si le rongement s'accompagne d'une tension qui monte avant et d'un soulagement après, s'il est difficile à arrêter même une fois remarqué, ou s'il continue malgré la douleur, c'est un profil à présenter à un médecin ou à un thérapeute — et un produit cosmétique n'en est pas la réponse.",
      },
      {
        heading: 'Ce qui déclenche vraiment : la situation, pas l’émotion',
        paragraphs: [
          "Le résultat le plus utile de cette littérature n'a rien de spectaculaire. Quand des chercheurs ont relevé les moments où des étudiants se rongeaient effectivement les ongles, le comportement se concentrait autour du fait d'être seul — de loin la fréquence la plus élevée — et autour de la charge de travail intellectuelle. Il chutait nettement pendant les interactions sociales, et davantage encore quand quelqu'un manifestait sa désapprobation.",
          "Relisez cela comme la description d'un déclencheur, parce que ce n'est pas la description d'une émotion. C'est la description d'une situation : non observé, et occupé. Seul à un bureau. Seul en voiture. Seul devant un écran à onze heures du soir. La main monte parce que rien ne la regarde et qu'autre chose occupe votre attention.",
          "C'est pourquoi « je me ronge quand je suis stressé » et « je me ronge quand je m'ennuie » sont tous deux vrais sans se contredire. Sous-stimulation et sur-stimulation produisent le même mouvement, parce que le mouvement ne porte pas du tout sur l'émotion : c'est un mécanisme d'autorégulation qui tourne en arrière-plan dès que l'attention est ailleurs. Le rongement, c'est ce que font les mains quand personne — vous compris — ne s'occupe d'elles.",
        ],
      },
      {
        heading: 'Pourquoi décider d’arrêter ne marche pas',
        paragraphs: [
          "Voici le problème mécanique, et c'est toute la raison pour laquelle la volonté a un si mauvais bilan face à ceci.",
          "Une décision consciente est disponible au moment où l'on remarque quelque chose. Un comportement automatique, par définition, a déjà commencé avant ce moment. Quand la pensée « je suis encore en train de me ronger les ongles » vous parvient, la main est à la bouche et l'ongle est déjà plus court. Vous ne décidez pas de vous ronger les ongles : vous réagissez au fait de l'avoir fait. La résolution s'applique au mauvais bout de la séquence.",
          "C'est aussi pourquoi les conseils habituels sont si inopérants. « Arrête » réclame une décision à un instant où aucune décision n'est offerte. « Garde les ongles courts » retire la surface mais pas le mouvement, et les gens s'attaquent alors à la peau. S'asseoir sur ses mains fonctionne tant qu'on y pense, c'est-à-dire tant qu'on se surveille — exactement la condition dans laquelle on n'allait de toute façon pas se ronger les ongles.",
          "Le point commun de toutes les approches qui fonctionnent, c'est qu'elles s'attaquent à la perception et non à la décision. Elles avancent le moment de prise de conscience, de l'après vers le pendant ou l'avant — et c'est seulement là qu'un choix existe réellement.",
        ],
      },
      {
        heading: 'Ce qui a des preuves derrière',
        intro:
          'Trois approches, par ordre décroissant de soutien publié.',
        table: {
          columns: ['Approche', 'Ce qu’on en sait'],
          rows: [
            [
              "L'entraînement à l'inversion d'habitude",
              "L'approche la mieux étayée, et de loin — une méthode comportementale, pas un produit. Elle comporte trois volets : apprendre à repérer le mouvement tôt, lui substituer une action concurrente que la main ne peut pas faire en même temps, et organiser un peu de soutien autour. Dans les essais, la longueur des ongles après traitement était d'environ 12,1 mm contre 8,8 mm pour le placebo, et une étude a rapporté une réduction de 99 % des épisodes contre 60 % pour une technique de comparaison. Un thérapeute formé est la voie la plus rapide ; la méthode est aussi assez bien documentée pour être travaillée seul.",
            ],
            [
              'Un produit amérisant',
              "Il fournit la prise de conscience, immédiatement et sans que vous ayez à y penser. Le goût arrive à l'instant où l'ongle atteint la bouche, ce qui place le moment de conscience exactement là où il doit être. C'est un rôle étroit, et c'est un rôle réel : la plupart des gens ne peuvent pas attraper un mouvement automatique par la seule intention. Ça ne traite pas la raison d'être de l'habitude : donc efficace sur le rongement distrait ordinaire, peu efficace quand autre chose l'alimente.",
            ],
            [
              'Les médicaments',
              "Preuves limitées, et pas une première étape. La N-acétylcystéine a montré une amélioration modeste à un mois dans une étude ; les antidépresseurs tricycliques ont montré une efficacité mais avec 44 % d'abandons, ce qui en dit long sur le vécu du traitement. Mentionné ici seulement parce que « médicament contre le rongement d'ongles » est une recherche courante, et que la réponse honnête est qu'il n'existe pas de traitement médicamenteux établi.",
            ],
          ],
        },
        note: "Combiner les deux premières est le choix par défaut raisonnable pour la plupart des adultes : le produit amérisant fournit la conscience dont l'inversion d'habitude a besoin pour avoir prise sur quelque chose.",
      },
      {
        heading: 'Ce que ça coûte, et c’est la raison de s’en occuper',
        paragraphs: [
          "La plupart des gens qui se rongent les ongles y voient un problème esthétique et une source de gêne. C'est réel, et il existe deux coûts moins évidents qu'il vaut la peine de connaître, sans qu'il s'agisse de faire peur.",
          "Le premier est dentaire. Le rongement habituel est associé à une usure des incisives, à des malocclusions, à une résorption radiculaire apicale et à des dysfonctionnements de l'articulation temporo-mandibulaire. Ce sont les conséquences documentées de l'usage des dents de devant pour une tâche à laquelle elles ne sont pas destinées, plusieurs milliers de fois.",
          "Le second est infectieux. Le panaris aigu — cette infection douloureuse et gonflée sur le côté d'un ongle — vient typiquement de l'inoculation de bactéries de la bouche dans une peau lésée du doigt, ce que le rongement fait précisément. C'est la complication la plus fréquente et celle qui envoie le plus souvent consulter.",
          "Ni l'un ni l'autre n'est une raison de s'alarmer, ni de se sentir plus mal à propos d'un comportement qui traîne déjà beaucoup de honte. Ce sont les raisons d'y consacrer un vrai effort plutôt que d'en reprendre la résolution en janvier.",
        ],
      },
      {
        heading: 'Par où commencer cette semaine',
        intro:
          "Quatre choses, dans cet ordre, dont aucune ne consiste à décider d'arrêter.",
        steps: [
          {
            name: 'Découvrez quand vous le faites réellement',
            text: "Pendant trois jours, notez la situation chaque fois que vous vous surprenez — pas l'émotion, la situation. Seul à un bureau, en voiture, devant un écran, au téléphone. La plupart des gens constatent que deux ou trois contextes expliquent la quasi-totalité des épisodes, et que le motif est plus précis et plus banal qu'ils ne l'imaginaient. On n'intervient pas sur une habitude qu'on n'a pas localisée.",
          },
          {
            name: 'Rendez le mouvement perceptible',
            text: "C'est l'étape vers laquelle la recherche ne cesse de pointer. Un vernis amer le fait chimiquement et sans effort de votre part, d'où son rôle de point de départ courant ; un rappel bien placé ou un repère physique sur la main peuvent aussi le faire, même s'ils supposent que vous pensiez à les mettre en place. L'objectif n'est pas d'arrêter la main. C'est de savoir que la main a bougé.",
          },
          {
            name: 'Donnez à la main autre chose à faire dans ces situations',
            text: "La réponse concurrente est le cœur de l'inversion d'habitude : quelque chose que la main ne peut pas faire en se rongeant les ongles, tenu une minute environ quand l'envie arrive. Un poing fermé, une main à plat sur la cuisse, un objet à tenir. Ça paraît dérisoire et c'est la partie la mieux étayée.",
          },
          {
            name: 'Réparez les ongles en parallèle, et soyez patient',
            text: "L'amélioration visible est ce qui fait tenir pendant la quinzaine difficile, et des ongles rongés mettent du temps à redevenir présentables : un ongle se renouvelle entièrement en six mois environ, donc les mains resteront nettement en retard sur l'habitude. Mener un durcisseur ou une crème nourrissante en parallèle vous donne quelque chose à constater entre-temps.",
          },
        ],
      },
      {
        heading: 'Ce que fabrique MAVALA, et ce que ça ne fait pas',
        items: [
          {
            anchor: 'MAVALA Stop, vernis amer',
            handle: 'mavala-stop',
            text: "Un vernis incolore au goût amer, appliqué tous les deux jours. Tout son rôle dans ce qui précède, c'est la deuxième étape : rendre le mouvement perceptible au moment où il se produit. C'est un produit cosmétique, pas un médicament ; il ne traite pas une pathologie et il ne s'attaque pas à la raison d'être de l'habitude. Sèche incolore et sans brillance, se porte par-dessus un vernis coloré, convient dès 3 ans, sans formaldéhyde, phtalates, laureth sulfate de sodium, paraben ni parfum.",
          },
          {
            anchor: 'MAVALA Stop Stylo',
            handle: 'mavala-stop-pen',
            text: "La même formule en stylo. Plus facile à emporter, et plus facile à appliquer sur la peau du pourtour de l'ongle — ce qui compte si vous grattez autant que vous rongez.",
          },
          {
            anchor: 'le plan 33 jours',
            handle: 'plan',
            path: '/blog/stop-nail-biting-plan',
            text: "Cette page, c'est le pourquoi. Celle-là, c'est le comment : le protocole complet semaine par semaine, à quoi s'attendre, et quoi faire en cas de rechute.",
          },
          {
            anchor: 'les vernis amers fonctionnent-ils vraiment ?',
            handle: 'evaluation',
            path: '/blog/do-bitter-nail-polishes-work',
            text: "L'évaluation honnête, avec les quatre critères sur lesquels juger un produit et les situations où ce n'est pas le bon outil.",
          },
          {
            anchor: 'les ongles rongés chez l’enfant, âge par âge',
            handle: 'children',
            path: '/blog/nail-biting-in-children',
            text: "Si la personne qui se ronge les ongles est un enfant, la décision est différente. Ce qui est normal à chaque âge, pourquoi le plancher est 3 ans, et comment aborder la question sans que ça devienne une punition.",
          },
        ],
      },
    ],
  },
};

/**
 * FAQPage payload.
 *
 * Drawn from the cause-shaped queries the 2026-09-04 pass found landing on
 * the PDP with nothing to answer them: "why do i bite my nails", "is nail
 * biting a sign of ocd", "anxiety biting nails", "nail biting medicine", plus
 * the perennial "how do i stop" and "is it bad for you".
 *
 * Each answer stands alone when quoted out of context, because that is how
 * AI Mode uses them. Figures trace to IJERPH 19(6):3392 and to the TLC
 * Foundation — see the header of this file.
 */
export const WHYBITE_FAQS = [
  {
    question: 'Why do I bite my nails?',
    answer:
      'Because it is an automatic behaviour rather than a decision. The movement is cued by a situation — most often being alone and mentally occupied — and it begins before you are aware of it, which is why you usually notice only after a nail is already shorter. Research tracking when people actually bite found the highest frequency when subjects were alone, and a sharp drop during social interaction. Boredom and concentration account for at least as much of it as stress does, and for many people it is simply a motor habit that became established and stayed.',
    question_fr: 'Pourquoi est-ce que je me ronge les ongles ?',
    answer_fr:
      "Parce que c'est un comportement automatique et non une décision. Le mouvement est appelé par une situation — le plus souvent être seul et mentalement occupé — et il commence avant que vous en ayez conscience : d'où le fait de ne le remarquer qu'une fois l'ongle déjà plus court. Des travaux relevant les moments réels de rongement ont trouvé la fréquence la plus élevée quand la personne était seule, et une chute nette pendant les interactions sociales. L'ennui et la concentration y sont pour au moins autant que le stress, et pour beaucoup de gens c'est simplement une habitude motrice qui s'est installée et qui est restée.",
  },
  {
    question: 'Is nail biting a sign of anxiety or OCD?',
    answer:
      'Usually not, despite how often it is said. One study of nail biters found only around 25% had a comorbid anxiety disorder or OCD, and OCD specifically ran at about 3.1% — roughly its rate in the general population, meaning nail biting on its own tells you very little. DSM-5 does file it under "Other Specified Obsessive-Compulsive and Related Disorders" as a body-focused repetitive behaviour, but that describes how the behaviour works rather than diagnosing anyone who does it. Stress genuinely does drive biting for some people; it is not the general explanation.',
    question_fr: "Se ronger les ongles est-il un signe d'anxiété ou de TOC ?",
    answer_fr:
      "Le plus souvent non, malgré la fréquence de cette affirmation. Une étude a trouvé qu'environ 25 % seulement des personnes concernées présentaient un trouble anxieux ou un TOC associé, le TOC proprement dit autour de 3,1 % — à peu près son taux dans la population générale : se ronger les ongles n'indique donc pas grand-chose à lui seul. Le DSM-5 classe bien ce comportement sous « autres troubles obsessionnels-compulsifs et apparentés spécifiés » en tant que comportement répétitif centré sur le corps, mais cela décrit son fonctionnement plutôt que cela ne diagnostique ceux qui le présentent. Le stress déclenche réellement le rongement chez certaines personnes ; ce n'est pas l'explication générale.",
  },
  {
    question: 'How common is nail biting?',
    answer:
      'Very. Up to 45% of children between roughly ten and puberty bite their nails, and the TLC Foundation for Body-Focused Repetitive Behaviors estimates that 20–30% of the general population bites chronically, with published estimates ranging from 12% to 44% depending on how the question is asked. It declines with age but plenty of adults never stop, and some begin in adulthood.',
    question_fr: "Se ronger les ongles, est-ce fréquent ?",
    answer_fr:
      "Très. Jusqu'à 45 % des enfants entre une dizaine d'années et la puberté se rongent les ongles, et la TLC Foundation for Body-Focused Repetitive Behaviors estime que 20 à 30 % de la population générale le fait de façon chronique, les estimations publiées allant de 12 à 44 % selon la formulation de la question. Cela diminue avec l'âge, mais beaucoup d'adultes n'arrêtent jamais, et certains commencent à l'âge adulte.",
  },
  {
    question: 'Why can I not just decide to stop biting my nails?',
    answer:
      'Because a decision is only available at the moment you notice something, and an automatic behaviour has already started before that moment arrives. By the time you think "I am doing it again", the nail is already shorter — you are reacting to having bitten, not choosing whether to. That is why "just stop" fails, why keeping nails short often moves the biting to the skin instead, and why every approach with evidence behind it starts by making the movement noticeable earlier rather than by asking for more resolve.',
    question_fr: "Pourquoi ne puis-je pas simplement décider d'arrêter ?",
    answer_fr:
      "Parce qu'une décision n'est disponible qu'au moment où l'on remarque quelque chose, et qu'un comportement automatique a déjà commencé avant ce moment. Quand vous pensez « je recommence », l'ongle est déjà plus court : vous réagissez au fait de l'avoir fait, vous ne choisissez pas de le faire. D'où l'échec du « arrête », d'où le fait que garder les ongles courts déplace souvent le geste vers la peau, et d'où le fait que toutes les approches étayées commencent par avancer le moment de la prise de conscience plutôt que par réclamer plus de volonté.",
  },
  {
    question: 'What actually stops nail biting?',
    answer:
      'Habit reversal training has the strongest evidence by a wide margin: catching the movement early, substituting a competing action the hand cannot perform while biting, and arranging support around it. In trials, post-treatment nail length was around 12.1 mm against 8.8 mm for placebo, and one study reported a 99% reduction in episodes against 60% for a comparison technique. A bitter deterrent does a narrower job well — it supplies the noticing automatically, which is the part most people cannot do by intending to. There is no established drug treatment. Combining the behavioural method with a deterrent is the sensible default for most adults.',
    question_fr: "Qu'est-ce qui fait vraiment arrêter ?",
    answer_fr:
      "L'entraînement à l'inversion d'habitude est de loin le mieux étayé : repérer le mouvement tôt, lui substituer une action concurrente que la main ne peut pas faire en se rongeant les ongles, et organiser du soutien autour. Dans les essais, la longueur des ongles après traitement était d'environ 12,1 mm contre 8,8 mm pour le placebo, et une étude a rapporté une réduction de 99 % des épisodes contre 60 % pour une technique de comparaison. Un produit amérisant fait bien un travail plus étroit : il fournit automatiquement la prise de conscience, la partie que la plupart des gens ne peuvent pas assurer par la seule intention. Il n'existe pas de traitement médicamenteux établi. Combiner la méthode comportementale et un produit amérisant est le choix par défaut raisonnable pour la plupart des adultes.",
  },
  {
    question: 'Is nail biting actually bad for you?',
    answer:
      'Beyond the appearance, there are two documented costs. Dental: habitual biting is associated with incisor wear, malocclusion, apical root resorption and temporomandibular joint dysfunction. Infection: acute paronychia, the painful swelling at the side of a nail, typically comes from inoculating mouth bacteria into broken skin on the finger, and it is the most common complication. Neither is a reason to panic, and both are reasons to treat it as worth real effort rather than another resolution.',
    question_fr: "Se ronger les ongles est-il vraiment nocif ?",
    answer_fr:
      "Au-delà de l'apparence, deux coûts sont documentés. Dentaire : le rongement habituel est associé à une usure des incisives, à des malocclusions, à une résorption radiculaire apicale et à des dysfonctionnements de l'articulation temporo-mandibulaire. Infectieux : le panaris aigu, ce gonflement douloureux sur le côté de l'ongle, vient typiquement de l'inoculation de bactéries buccales dans une peau lésée du doigt, et c'est la complication la plus fréquente. Ni l'un ni l'autre n'est une raison de s'alarmer, et les deux sont des raisons d'y consacrer un vrai effort plutôt qu'une résolution de plus.",
  },
  {
    question: 'Is there a medicine for nail biting?',
    answer:
      'There is no established drug treatment. N-acetylcysteine showed modest improvement at one month in one study, and tricyclic antidepressants showed efficacy in trials but with a 44% dropout rate. That is the whole of the evidence base, and it is why the behavioural approaches and a deterrent are where the practical answers are. A bitter nail polish is a cosmetic product, not a medication, and it makes no medical claim.',
    question_fr: "Existe-t-il un médicament contre le rongement d'ongles ?",
    answer_fr:
      "Il n'existe pas de traitement médicamenteux établi. La N-acétylcystéine a montré une amélioration modeste à un mois dans une étude, et les antidépresseurs tricycliques ont montré une efficacité dans des essais, mais avec 44 % d'abandons. C'est l'ensemble des données disponibles, et c'est pourquoi les réponses pratiques se trouvent du côté des approches comportementales et des produits amérisants. Un vernis amer est un produit cosmétique, pas un médicament, et il ne formule aucune allégation médicale.",
  },
  {
    question: 'When should I see a doctor about nail biting?',
    answer:
      'When it is hard to stop even after you notice it, when it continues past pain, when it follows a build-up of tension that the biting relieves, when it causes repeated infections, or when it is causing real distress or social avoidance. That pattern is what distinguishes a body-focused repetitive behaviour from a habit, and the treatments for it are behavioural rather than cosmetic. A doctor, or a therapist trained in habit reversal, is the right starting point — a nail product is not.',
    question_fr: 'Quand faut-il consulter ?',
    answer_fr:
      "Quand c'est difficile à arrêter même une fois remarqué, quand ça continue malgré la douleur, quand ça suit une montée de tension que le geste soulage, quand ça provoque des infections à répétition, ou quand ça cause une véritable détresse ou un évitement social. C'est ce profil qui distingue un comportement répétitif centré sur le corps d'une simple habitude, et les traitements en sont comportementaux et non cosmétiques. Un médecin, ou un thérapeute formé à l'inversion d'habitude, est le bon point de départ — pas un produit pour les ongles.",
  },
];

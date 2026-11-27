/*
 * ===========================================================
 *  Travel data — edit this file to add countries and photos
 * ===========================================================
 *
 *  Each key must match the country name used by the map data, e.g.
 *    "Germany", "Portugal", "France", "Taiwan", "Japan",
 *    "United States of America", "United Kingdom", "South Korea", "Spain" ...
 *
 *  Put photos under photos/<folder>/ and point `src` at them.
 *  If a photo is missing, the site shows a gradient placeholder instead.
 *
 *  Fields:
 *    name      display name
 *    flag      flag emoji
 *    lat/lng   where the pin sits and where the camera flies to
 *    visited   when / where (free text)
 *    intro     short introduction shown with the photos
 *    photos[]
 *      src       photo path
 *      title     building name
 *      location  city / area
 *      year      when it was built
 *      story     the history behind it — an array of paragraphs
 *      focus     optional: which part to keep when the photo is cropped, e.g. "75% 50%"
 */

const TRAVELS = {
  Germany: {
    name: "Germany",
    flag: "🇩🇪",
    lat: 48.14, lng: 11.58,
    visited: "Munich",
    intro: "Munich, capital of Bavaria — a Gothic Revival town hall, Baroque churches, and the “Athens on the Isar” that King Ludwig I dreamed up.",
    photos: [
      {
        src: "photos/germany/neues-rathaus.jpg",
        title: "New Town Hall (Neues Rathaus)",
        location: "Marienplatz, Munich",
        year: "1867–1905",
        story: [
          "Designed by Georg von Hauberrisser and built in three phases between 1867 and 1905 — with the Glockenspiel added in 1908 — the New Town Hall is one of Germany's finest examples of Gothic Revival architecture.",
          "Its 85-metre tower holds the famous Glockenspiel: 43 bells and 32 life-size figures. The upper tier re-enacts the 1568 wedding of Duke Wilhelm V and Renata of Lorraine, complete with a jousting match. The lower tier shows the Coopers' Dance — legend says that after a 16th-century plague, the barrel-makers danced through the streets to coax frightened townspeople back outside.",
          "The golden Virgin Mary on the tall column at the right of the photo crowns the Mariensäule, raised in 1638 — it's where Marienplatz gets its name."
        ]
      },
      {
        src: "photos/germany/nationaltheater.jpg",
        title: "National Theatre (Bavarian State Opera)",
        location: "Max-Joseph-Platz, Munich",
        year: "1818 (rebuilt 1963)",
        story: [
          "Karl von Fischer's National Theatre opened in 1818, only to burn down in 1823. Leo von Klenze rebuilt it by 1825, adding the double pediment — the Corinthian portico is textbook Neoclassicism.",
          "It was a key stage for Richard Wagner: both Tristan und Isolde (1865) and Die Meistersinger von Nürnberg (1868) premiered here.",
          "Allied bombing destroyed the theatre in 1943, and it only reopened in 1963. Look closely at the frieze: “APOLLINI MVSISQVE REDDITVM MCMLXIII” — “Restored to Apollo and the Muses, 1963” — marks that rebirth."
        ]
      },
      {
        src: "photos/germany/propylaeen.jpg",
        title: "Propyläen",
        location: "Königsplatz, Munich",
        year: "1854–1862",
        story: [
          "King Ludwig I of Bavaria adored ancient Greece and wanted to turn Munich into an “Athens on the Isar”. Leo von Klenze modelled this gateway on the Propylaea of the Athenian Acropolis: a Doric colonnade flanked by two massive towers.",
          "It also commemorates the Greek War of Independence and Ludwig's son Otto, who became the first King of modern Greece in 1832. The reliefs on the towers depict scenes from that war.",
          "The irony: the gate was finished in 1862 — the very year Otto was overthrown and sent back to Bavaria."
        ]
      },
      {
        src: "photos/germany/altes-rathaus.jpg",
        title: "Old Town Hall (Altes Rathaus)",
        location: "Marienplatz, Munich",
        year: "1470–1480",
        story: [
          "Between 1470 and 1480, Jörg von Halsbach — also the architect of the Frauenkirche — rebuilt the Old Town Hall in its late Gothic form. It became the “old” one in 1874, when the council moved across the square to the New Town Hall.",
          "On the night of 9 November 1938, Joseph Goebbels gave an inflammatory speech in its great hall that unleashed Kristallnacht, the pogrom against Germany's Jews.",
          "Badly damaged in the Second World War, it was rebuilt in its Gothic form; the tower only returned in 1974. Today the tower houses a toy museum — I walked right past its entrance that day."
        ]
      },
      {
        src: "photos/germany/asamkirche.jpg",
        title: "Asam Church (St. Johann Nepomuk)",
        location: "Sendlinger Straße, Munich",
        year: "1733–1746",
        story: [
          "The Asam brothers — Egid Quirin, a sculptor, and Cosmas Damian, a painter — built this church without any commission, as their own private chapel — Egid Quirin bought the plots right next to his house for it.",
          "It's only about 8 metres wide, yet packed with gold, marble and frescoes, making it one of the most lavish works of late Baroque in southern Germany. Egid Quirin could even see the high altar through a window in his own house.",
          "Public pressure eventually forced them to open it to everyone, and it's now one of Munich's favourite hidden gems."
        ]
      },
      {
        src: "photos/germany/michaelskirche.jpg",
        title: "St. Michael's Church",
        location: "Neuhauser Straße, Munich",
        year: "1583–1597",
        story: [
          "Duke Wilhelm V of Bavaria built St. Michael's for the Jesuits. It is the largest Renaissance church north of the Alps and a landmark of the Counter-Reformation.",
          "In 1590, during construction, the original tower collapsed. The duke took it as a sign from heaven and ordered the church enlarged. Its barrel vault spans about 20 metres without supports — only St. Peter's in Rome has a larger one.",
          "Between the two main doors, a bronze Archangel Michael defeats a demon. Down in the crypt lies Ludwig II, Bavaria's “fairy-tale king”."
        ]
      }
    ]
  },

  Netherlands: {
    name: "Netherlands",
    flag: "🇳🇱",
    lat: 52.09, lng: 5.12,
    visited: "Utrecht & Amsterdam",
    intro: "Utrecht, where a cathedral tower has stood alone since a storm took its nave in 1674, and Amsterdam's red-brick landmarks, from a Gothic-style post office to the stock exchange that pointed architecture toward the modern age.",
    photos: [
      {
        src: "photos/netherlands/magna-plaza.jpg",
        title: "Magna Plaza",
        location: "Nieuwezijds Voorburgwal, Amsterdam",
        year: "1895–1899",
        story: [
          "Behind the Royal Palace on Dam Square stands Amsterdam's former main post office, built between 1895 and 1899 to a design by Cornelis Hendrik Peters. It served both as the public post office and as the headquarters of the national postal service.",
          "Its striped red brick and pale stone, stepped gables and pointed towers made the style so recognisable it was nicknamed \"Post Office Gothic\". Amsterdammers also called it \"Perenburg\", Pear Castle, after the pear-shaped tops of its towers.",
          "The building has been a national monument since 1974. Around 1990–1992 it was converted into Magna Plaza, the city's first indoor shopping centre, which is why the banner outside reads \"since 1899\"."
        ]
      },
      {
        src: "photos/netherlands/dom-tower-dusk.jpg",
        title: "Dom Tower (Domtoren)",
        location: "Domplein, Utrecht",
        year: "1321–1382",
        story: [
          "Built between 1321 and 1382 to a design by John of Hainaut, the Dom Tower rises about 112 metres. It is the tallest church tower in the Netherlands, and 465 steps lead to the top.",
          "It was meant to be the bell tower of St. Martin's Cathedral. On 1 August 1674 a violent storm brought down the cathedral's unfinished nave, but the tower survived. The nave was never rebuilt, so the tower has stood on its own ever since, with a square where the church once was.",
          "Inside hang 14 swinging bells weighing about 32 tonnes in all, still rung by hand by Utrecht's bell-ringers' guild. The largest, Salvator, was cast by Geert van Wou in 1505 and weighs over 8,000 kilograms. There is also a 50-bell carillon whose core dates from 1664, cast by the Hemony brothers."
        ]
      },
      {
        src: "photos/netherlands/domplein-statue.jpg",
        title: "Resistance Monument, Domplein",
        location: "Domplein, Utrecht",
        year: "1949",
        story: [
          "This limestone woman carrying a torch is Utrecht's Resistance Monument, by sculptor Corinne Franzen-Heslenfeld. Prince Bernhard unveiled it on 4 May 1949, and the city's Remembrance Day ceremony is held here every year.",
          "The sculptor chose a woman on purpose, to honour the important role women played in the wartime Resistance. Locals affectionately nickname her \"Mien with her ice-cream cone\", because of the shape of the torch.",
          "Behind her is the closing wall of the Domkerk. The church you see today is only its choir and transept: the nave that once linked it to the tower collapsed in the 1674 storm. The giant printed banner of a Gothic interior seems to fill that missing space, and coloured paving across the square traces where the nave's walls and pillars once stood."
        ]
      },
      {
        src: "photos/netherlands/academiegebouw.jpg",
        title: "University Hall & Count John of Nassau",
        location: "Domplein, Utrecht",
        year: "Hall 1891–1894 · statue 1883",
        story: [
          "Utrecht University's ceremonial home, the Academiegebouw, has a neo-Renaissance front built between 1891 and 1894 by master builders Eugen Gugel and F.J. Nieuwenhuis. PhD defences and graduations are still held here.",
          "Its oldest part is far older: the Aula, once the Great Chapter House of the cathedral, dating from 1462. In 1579 the Union of Utrecht was signed in this hall, an alliance often seen as the beginning of the Dutch state. The university itself was founded in 1636.",
          "The bronze statue in front, by Jean Theodore Stracké (1883), is Count John VI of Nassau-Dillenburg, a younger brother of William of Orange. He was the driving force behind the Union of Utrecht, which is why he stands beside the hall where it was signed."
        ]
      },
      {
        src: "photos/netherlands/beurs-van-berlage.jpg",
        title: "Beurs van Berlage",
        location: "Damrak, Amsterdam",
        year: "1898–1903",
        story: [
          "Hendrik Petrus Berlage designed this former commodity exchange, built between 1898 and 1903 and opened by Queen Wilhelmina. He turned away from ornate historical styles toward honest, visible brick and steel, and the building is seen as a turning point toward modern Dutch architecture.",
          "The tower clock reads \"BEIDT UW TIJD\", roughly \"Bide your time\", a line by the poet Albert Verwey. It is often read as a quiet warning to the traders inside.",
          "Trading eventually moved out, and today it is a venue for concerts, exhibitions and conferences. In 2002 the civil wedding of Willem-Alexander and Máxima took place here. The slender spire in the background is most likely the tower of the Oude Kerk, Amsterdam's oldest church."
        ]
      }
    ]
  },

  Belgium: {
    name: "Belgium",
    flag: "🇧🇪",
    lat: 51.22, lng: 4.40,
    visited: "Antwerp",
    intro: "Antwerp, the port city on the Scheldt: a railway station built like a cathedral, a Renaissance city hall, a castle gate older than the city around it, and a cathedral spire that still rules the skyline.",
    photos: [
      {
        src: "photos/belgium/antwerpen-centraal.jpg",
        title: "Antwerpen-Centraal Station",
        location: "Antwerp",
        year: "1895–1905",
        story: [
          "Antwerp's central station was built between 1895 and 1905 to designs by Bruges architect Louis Delacenserie, and opened on 11 August 1905. The \"ANNO MCMV\" carved beside the clock means just that: the year 1905.",
          "With its stone waiting hall under a towering dome, it earned the nickname \"the railway cathedral\". Behind it, engineer Clément Van Bogaert's iron-and-glass train shed is about 185 metres long. Below the clock sits Antwerp's coat of arms, a castle beneath a crown, framed by golden horns of plenty.",
          "It came close to being demolished more than once in the 20th century and was damaged by V-2 rockets in the Second World War. Between 1998 and 2007 it was rebuilt into a through station with tunnels and four levels. In 2014 Mashable ranked it the most beautiful railway station in the world."
        ]
      },
      {
        src: "photos/belgium/stadhuis-brabo.jpg",
        title: "City Hall & Brabo Fountain",
        location: "Grote Markt, Antwerp",
        year: "1561–1565 · fountain 1887",
        story: [
          "Antwerp City Hall was built between 1561 and 1565, led by Cornelis Floris de Vriendt. Its blend of Flemish and Italian Renaissance became a model for city halls across northern Europe. It was burned to a shell during the Spanish Fury of 1576 and rebuilt; after a four-year restoration it reopened in June 2022. It is part of the UNESCO-listed Belfries of Belgium and France.",
          "In front stands Jef Lambeaux's Brabo Fountain of 1887. Legend says the giant Druon Antigoon demanded tolls from ships on the Scheldt and cut off the hand of anyone who refused to pay, until the Roman soldier Silvius Brabo cut off the giant's hand and threw it into the river.",
          "That legend gives a folk explanation of the city's name, \"hand werpen\", to throw a hand. Historians prefer a less dramatic origin: \"aan de werpen\", a settlement on raised ground by the water."
        ]
      },
      {
        src: "photos/belgium/fortunata-antverpia.jpg",
        title: "Het Steen · Fortunata Antverpia",
        location: "Steenplein, Antwerp",
        year: "c. 1200–1225 · restored 1887–1890",
        story: [
          "Het Steen is Antwerp's oldest building: the gatehouse of a ducal castle built around 1200–1225 on the bank of the Scheldt. Charles V had it rebuilt around 1520 and gave it to the city in 1549. From 1303 to 1827 it served as a prison.",
          "The tower in my photo belongs to the neo-Gothic restoration of 1887–1890, which added the stepped gable, the timber-framed top and the row of arches on corbels. The painted relief shows the arms of the burgraviate of Antwerp, a castle beneath a black double-headed eagle, held by a knight and a woman, with the ribbon \"Fortunata Antverpia\", \"fortunate Antwerp\".",
          "Most of the castle was torn down in the 19th century. Het Steen later housed the city's maritime museum, and after a renovation it reopened in 2021 as a visitor centre."
        ]
      },
      {
        src: "photos/belgium/willem-elsschot.jpg",
        focus: "74% 50%",   // keep the statue in frame when the photo is cropped
        title: "Willem Elsschot Statue",
        location: "Mechelseplein, Antwerp",
        year: "1994",
        story: [
          "This seated bronze by Wilfried Pas, put up in 1994, honours Willem Elsschot, the pen name of Antwerp writer Alfons de Ridder (1882–1960). It sits on Mechelseplein, in front of today's Antwerp Management School.",
          "Elsschot wrote sharp, compact novels such as Villa des Roses (1913), Lijmen (1924) and Kaas (1933). He also ran his own advertising agency for most of his life, a trade he openly said he disliked, and it supplied material for his satire.",
          "His most quoted lines are about the gap between wishes and life: \"between dream and deed stand laws in the way, and practical objections\"."
        ]
      },
      {
        src: "photos/belgium/cathedral.jpg",
        title: "Cathedral of Our Lady",
        location: "Antwerp",
        year: "1352–1521",
        story: [
          "Antwerp's Cathedral of Our Lady was built between 1352 and 1521 and was never fully finished. Only the north tower was completed: at 123 metres it is the tallest church tower in the Benelux. The south tower was abandoned partway up.",
          "The church survived a great fire in 1533 and the iconoclasm of 1566. Inside hang four works by Rubens, including The Raising of the Cross and The Descent from the Cross. French troops carried both off to Paris, and they came back in the 19th century.",
          "Legend has it that Emperor Charles V said the spire should be kept under glass. The tower is part of the UNESCO-listed Belfries of Belgium and France, and from almost any street in the old town you can see it rising over the rooftops, just as in this photo."
        ]
      }
    ]
  },

  Japan: {
    name: "Japan",
    flag: "🇯🇵",
    lat: 34.8, lng: 135.6,
    visited: "Kyoto & Osaka",
    intro: "Spring in Kansai — dawn walks through Kyoto's temples and cherry blossoms, then Osaka's castle, canals and neon-lit streets.",
    photos: [
      {
        src: "photos/japan/kiyomizu-dera.jpg",
        title: "Kiyomizu-dera",
        location: "Higashiyama, Kyoto",
        year: "Founded 778 (main hall rebuilt 1633)",
        story: [
          "Kiyomizu-dera is said to have been founded in 778, taking its name — “pure water” — from the Otowa waterfall on its grounds. Fire destroyed it many times; the current main hall was rebuilt in 1633 by Tokugawa Iemitsu, the third Tokugawa shogun.",
          "Its famous stage juts out from the hillside about 13 metres above the ground, held up by a lattice of huge zelkova pillars slotted together with wooden joints instead of nails.",
          "In Japanese, “jumping off the stage at Kiyomizu” means taking the plunge on a bold decision. In 1994 the temple became part of the Historic Monuments of Ancient Kyoto World Heritage Site."
        ]
      },
      {
        src: "photos/japan/yasaka-pagoda.jpg",
        title: "Yasaka Pagoda (Hōkan-ji)",
        location: "Higashiyama, Kyoto",
        year: "Rebuilt 1440",
        story: [
          "The five-storey pagoda of Hōkan-ji is said to trace back to Prince Shōtoku in the late 6th century, making the temple one of the oldest in Kyoto.",
          "Fire and lightning destroyed the pagoda several times. The tower standing today was rebuilt in 1440 with the support of Ashikaga Yoshinori, the sixth Muromachi shogun. At about 46 metres, it is one of the tallest wooden pagodas in Japan.",
          "I took this at dawn, before the crowds arrived — the stone-paved slope of Yasaka-dōri leading up to it is one of the most photographed streets in Kyoto."
        ]
      },
      {
        src: "photos/japan/yasaka-shrine.jpg",
        title: "Yasaka Shrine · Dance Hall",
        location: "Gion, Kyoto",
        year: "Founded c. 7th century",
        story: [
          "Yasaka Shrine, known for centuries as Gion-sha, is the guardian shrine of the Gion district. Its history is thought to reach back to the 7th century.",
          "In 869, during a deadly epidemic, Emperor Seiwa ordered a ritual to appease the god of this shrine: 66 decorated halberds, one for each province of Japan, were raised in the capital. That ceremony grew into the Gion Matsuri, held every July and one of the most famous festivals in Japan.",
          "The hall in my photo is the Buden, the shrine's dance stage. Each of its hundreds of paper lanterns carries the name of a local business that donated to the shrine — and at night they are all lit up."
        ]
      },
      {
        src: "photos/japan/gion-shirakawa.jpg",
        title: "Gion Shirakawa",
        location: "Gion, Kyoto",
        year: "Rebuilt after 1865",
        story: [
          "The Shirakawa canal runs through one of the most picturesque corners of Gion, Kyoto's geisha district. Wooden teahouses with bamboo blinds line its banks, and weeping willows and cherry trees hang over the water.",
          "Most of the wooden teahouses and machiya along the canal date from the rebuilding after a great fire in 1865, when Gion was booming as a pleasure quarter at the end of the Edo period.",
          "The neighbouring Shinbashi area is a nationally protected preservation district for traditional buildings. I walked along the canal early on a spring morning, with the cherry trees in bloom and the streets still quiet."
        ]
      },
      {
        src: "photos/japan/museum-of-kyoto.jpg",
        title: "Museum of Kyoto · Annex",
        location: "Sanjō-dōri, Kyoto",
        year: "1906",
        story: [
          "This red-brick building opened in 1906 as the Kyoto branch of the Bank of Japan. It was designed by Tatsuno Kingo — the architect of Tokyo Station — together with his student Nagano Uheiji.",
          "The bold red brick striped with white stone, together with its corner turrets, is so typical of his work that in Japan it's simply called the “Tatsuno style”.",
          "It is now a designated Important Cultural Property and serves as the annex of the Museum of Kyoto, hosting exhibitions and concerts. I passed it late at night, when the façade was lit up against the dark sky."
        ]
      },
      {
        src: "photos/japan/osaka-castle.jpg",
        title: "Osaka Castle",
        location: "Osaka",
        year: "Begun 1583 (current keep 1931)",
        story: [
          "In 1583 Toyotomi Hideyoshi began building a dazzling castle on the site of the Ishiyama Hongan-ji temple — a symbol of his power as he unified Japan.",
          "In the Summer Siege of Osaka in 1615, Tokugawa Ieyasu took the castle and the Toyotomi clan was wiped out. The Tokugawa rebuilt it, even re-laying the stone walls, but the keep burned after a lightning strike in 1665.",
          "Today's keep was rebuilt in reinforced concrete in 1931, paid for by donations from Osaka's citizens and modelled on Toyotomi-era folding screens. The top floor is decorated with golden tigers and shachihoko. The glass elevator beside it was added later for accessibility."
        ]
      },
      {
        src: "photos/japan/miraiza-osakajo.jpg",
        title: "Miraiza Osaka-jo",
        location: "Osaka Castle Park, Osaka",
        year: "1931",
        story: [
          "This castle-like building was completed in 1931, the same year Osaka Castle's keep was rebuilt. It was the headquarters of the Imperial Japanese Army's 4th Division — and its turrets and battlements were designed to look like a medieval European fortress.",
          "After the Second World War it housed the Osaka police headquarters, and from 1960 to 2001 it was the Osaka City Museum.",
          "After sixteen years standing empty, it reopened in 2017 as Miraiza Osaka-jo, with restaurants, cafés and a rooftop terrace looking out over the castle keep."
        ]
      },
      {
        src: "photos/japan/dotonbori-glico.jpg",
        title: "Dōtonbori & the Glico Man",
        location: "Namba, Osaka",
        year: "Canal dug 1612–1615",
        story: [
          "Dōtonbori takes its name from Dōton (Nariyasu Dōton, long remembered as Yasui Dōton), who began digging this canal in 1612. He was killed in the Siege of Osaka before it was finished; his partners completed it in 1615.",
          "In the Edo period the canal banks were lined with kabuki and bunraku theatres, and the area has been Osaka's entertainment district ever since — famous for the motto kuidaore, “eat until you drop”.",
          "The running man on the billboard is the Glico Man, a caramel advertisement that first went up here in 1935. The sign has been rebuilt several times — the one in my photo is lit by LEDs — and copying his victory pose on Ebisu Bridge is a rite of passage for every visitor."
        ]
      },
      {
        src: "photos/japan/tsutenkaku.jpg",
        title: "Tsutenkaku",
        location: "Shinsekai, Osaka",
        year: "1912 (current tower 1956)",
        story: [
          "The first Tsutenkaku went up in 1912 as the centrepiece of the Shinsekai (“New World”) entertainment district. Its design was audacious: an Arc de Triomphe on the bottom and an Eiffel Tower on top.",
          "Damaged by a nearby fire in 1943, it was dismantled and its steel donated to the war effort. The current tower, designed by “tower doctor” Tachu Naito, was rebuilt in 1956 by a company set up and funded by local residents. It stands about 103 metres tall (108 m with its spire).",
          "Inside sits Billiken, a lucky god whose feet you rub for good fortune. The Hitachi sign on the tower has been lit since 1957, and the streets below are one of the birthplaces of Osaka's kushikatsu."
        ]
      }
    ]
  },

  Portugal: {
    name: "Portugal",
    flag: "🇵🇹",
    lat: 38.72, lng: -9.14,
    visited: "Lisbon & Sintra",
    intro: "Where the Age of Discovery set sail. Three days from Belém's monastery and maritime monuments, up to Sintra's fairy-tale palaces, and back down to the Lisbon rebuilt after the great earthquake of 1755.",
    photos: [
      {
        src: "photos/portugal/jeronimos.jpg",
        title: "Jerónimos Monastery",
        location: "Belém, Lisbon",
        year: "Begun 1501",
        story: [
          "King Manuel I began the monastery in 1501 on the spot where Vasco da Gama's crew had prayed before sailing for India. Meant as a royal burial church, it was largely funded by taxes on the spice trade and took nearly a century to complete.",
          "It is the masterpiece of the Manueline style: a Gothic skeleton carved all over with ropes, coral, seaweed and armillary spheres, as if the Age of Discovery had been set in stone.",
          "Vasco da Gama lies here, beside the tomb of Portugal's great poet Luís de Camões (though whether his real remains are inside is uncertain). When the monastery closed in 1834, its custard-tart recipe ended up at a sugar refinery next door, which began baking them in 1837 — today's famous pastéis de Belém. The monastery and Belém Tower became a World Heritage Site in 1983."
        ]
      },
      {
        src: "photos/portugal/belem-tower.jpg",
        title: "Belém Tower",
        location: "Belém, Lisbon",
        year: "1514–1519",
        story: [
          "Built between 1514 and 1519, Belém Tower guarded the mouth of the Tagus and the port of Lisbon — and was the last glimpse of home for countless fleets heading out to sea.",
          "It is richly Manueline too. One of its carvings is a rhinoceros, said to be modelled on the rhino sent from India to the king in 1515 — the same animal Albrecht Dürer made famous in his woodcut.",
          "The tower originally stood on a small island in the river; as land was gradually reclaimed along the riverbank, it ended up almost touching the shore."
        ]
      },
      {
        src: "photos/portugal/padrao.jpg",
        title: "Monument to the Discoveries",
        location: "Belém, Lisbon",
        year: "1960",
        story: [
          "The monument began as a temporary structure for the Portuguese World Exhibition of 1940. It was rebuilt permanently in concrete and stone in 1960 for the 500th anniversary of the death of Prince Henry the Navigator.",
          "Standing 56 metres tall, it is shaped like the prow of a caravel. Henry leads at the front holding a small ship, followed by 32 explorers, kings, missionaries and scholars, among them Vasco da Gama and Magellan.",
          "The square in front is paved with a huge compass rose and world map, marking where and when Portuguese navigators reached each part of the globe."
        ]
      },
      {
        src: "photos/portugal/pena-palace.jpg",
        title: "Pena Palace",
        location: "Sintra",
        year: "1840s",
        story: [
          "A 16th-century monastery once stood on this hilltop, left almost in ruins after the 1755 earthquake. In 1838 the art-loving king consort Ferdinand II bought it and, with German architect Baron von Eschwege, turned it into a dreamlike Romantic palace.",
          "Gothic, Manueline, Moorish and Renaissance styles are mixed together and painted in bright red, yellow and tile-blue. It's considered a landmark of European Romanticism, built decades before Bavaria's similar fairy-tale castle, Neuschwanstein. Inside, I found a stone plaque carved “ANNO DE MDCCCXL” — the year 1840.",
          "On a clear day you can see all the way to the Atlantic from the terraces. The Cultural Landscape of Sintra became a World Heritage Site in 1995."
        ]
      },
      {
        src: "photos/portugal/initiation-well.jpg",
        title: "Quinta da Regaleira · Initiation Well",
        location: "Sintra",
        year: "1904–1910",
        story: [
          "Quinta da Regaleira belonged to António Augusto Carvalho Monteiro, a Brazilian-born tycoon nicknamed “Monteiro the Millionaire”. Between 1904 and 1910 he had Italian architect Luigi Manini fill the estate with mysterious symbols.",
          "This “Initiation Well” never held water. Its spiral staircase drops about 27 metres through nine levels, often read as Dante's nine circles of Hell, or as a Masonic or Templar initiation rite — descending from light into darkness before being reborn at the surface.",
          "At the bottom, tunnels lead out to the lake and grottoes of the estate — I took quite a few photos down there too."
        ]
      },
      {
        src: "photos/portugal/rua-augusta-arch.jpg",
        title: "Rua Augusta Arch",
        location: "Praça do Comércio, Lisbon",
        year: "Completed 1873",
        story: [
          "On 1 November 1755, Lisbon was struck by an earthquake, a tsunami and fire. The lower city was almost entirely destroyed, along with the royal palace by the river. The Marquis of Pombal led the reconstruction, laying out a new grid of streets with earthquake-resistant buildings.",
          "The arch was meant as the symbol of that rebirth, but it wasn't finished until 1873. At the top, Glory crowns Genius and Valour; below stand historic figures including Vasco da Gama and the Marquis of Pombal.",
          "The Latin inscription “VIRTVTIBVS MAIORVM VT SIT OMNIBVS DOCVMENTO” means “To the virtues of the ancestors, as a lesson to all.” Walk through it and you reach Praça do Comércio, where the royal palace once faced the Tagus."
        ]
      },
      {
        src: "photos/portugal/se-cathedral.jpg",
        title: "Lisbon Cathedral (Sé)",
        location: "Alfama, Lisbon",
        year: "Begun 1147",
        story: [
          "In 1147 Afonso Henriques, Portugal's first king, took Lisbon from the Moors and began building this cathedral on the site of the city's mosque. It is the oldest church in Lisbon.",
          "Two square towers and thick walls make it look like a fortress — typical of Romanesque architecture — with a rose window set between them.",
          "Earthquakes, including the one of 1755, damaged it many times, so the interior is a mix of styles from different eras. Tradition says Lisbon's best-loved saint, St. Anthony, was born nearby and baptised here."
        ]
      }
    ]
  },

  France: {
    name: "France",
    flag: "🇫🇷",
    lat: 49.44, lng: 1.10,
    visited: "Rouen",
    intro: "Rouen, capital of Normandy — the “city of a hundred spires”, as Victor Hugo called it. I first wandered the old town on a bright morning between rain showers, and came back another day when a flea market filled the streets.",
    photos: [
      {
        src: "photos/france/cathedral.jpg",
        title: "Rouen Cathedral",
        location: "Place de la Cathédrale, Rouen",
        year: "12th–16th century",
        story: [
          "Notre-Dame de Rouen was built and rebuilt over four centuries, so its façade is a catalogue of Gothic styles — from early Gothic portals to the lace-like Flamboyant stonework of the late Middle Ages.",
          "The tower on the right is the Tour de Beurre, the “Butter Tower”. It was paid for with donations from citizens who bought the right to keep eating butter and other dairy foods during Lent.",
          "In 1892 and 1893 Claude Monet worked from rented rooms facing the cathedral, painting this façade more than thirty times, at every hour and in every kind of weather. Its cast-iron spire, built between 1825 and 1884, reaches 151 metres — the tallest in France — and the heart of Richard the Lionheart is buried inside."
        ]
      },
      {
        src: "photos/france/gros-horloge.jpg",
        title: "Gros-Horloge",
        location: "Rue du Gros-Horloge, Rouen",
        year: "Movement 1389 · dial 1529",
        story: [
          "The clock's mechanism dates from 1389, making it one of the oldest clock movements in France, still in working order. At first it had no face at all — it was housed in the belfry next door.",
          "Around 1527–1529 a Renaissance arch was built across the street and the clock was given two great golden dials, one on each side, about 2.5 metres across. There is only one hand, ending in a lamb, the symbol of Rouen; a small sphere above shows the phases of the moon.",
          "That morning I set out specifically to find this street — and it's still the busiest one in the old town, with everyone stopping under the arch to look up."
        ]
      },
      {
        src: "photos/france/saint-maclou.jpg",
        title: "Saint-Maclou Church",
        location: "Place Barthélémy, Rouen",
        year: "1437–1521",
        story: [
          "Saint-Maclou is one of the purest examples of Flamboyant Gothic — the late Gothic style named after its flame-like tracery. Parisian master mason Pierre Robin drew up the plans around 1437, and the church was consecrated in 1521.",
          "Its most famous feature is the curved west porch with five gables, fanning out towards the square like an open book of stone. The carved wooden doors beneath are Renaissance masterpieces.",
          "The 83-metre spire was only added in the 19th century. The church was badly damaged in the bombing of 1944 and needed a long restoration."
        ]
      },
      {
        src: "photos/france/sainte-jeanne-darc.jpg",
        title: "Church of Saint Joan of Arc",
        location: "Place du Vieux-Marché, Rouen",
        year: "1979",
        story: [
          "On 30 May 1431, Joan of Arc was burned at the stake in Rouen's old market square. This church, designed by Louis Arretche and dedicated in 1979, stands right next to the spot.",
          "Its sweeping roof is often said to evoke the flames of the stake, and an upturned Viking ship — a nod to Normandy's Norse past. Inside, the wooden ceiling curves overhead like the hull of a boat.",
          "The wall of colour comes from much older glass: 16th-century Renaissance windows from the church of Saint-Vincent, which was destroyed in 1944. The windows had been taken down for safekeeping before the bombing, and were built into this modern church instead."
        ]
      },
      {
        src: "photos/france/palais-de-justice.jpg",
        title: "Palais de Justice",
        location: "Rue aux Juifs, Rouen",
        year: "Begun 1499",
        story: [
          "Begun in 1499 for the Exchequer of Normandy, which later became the Parliament of Normandy, this is one of the most spectacular civic buildings of late Gothic France — every roofline bristles with pinnacles, gables and carved stone lace.",
          "The Allied bombing of 1944 hit it hard. Shell fragments pitted the walls, and some of those scars were deliberately left unrepaired so the war would never be forgotten.",
          "In 1976, workers repaving the courtyard uncovered something remarkable: the “Maison Sublime”, a Romanesque building from around 1100, carved with Hebrew graffiti. It is thought to be the oldest surviving Jewish monument in France — a reminder that this street, Rue aux Juifs, was once the heart of Rouen's Jewish quarter."
        ]
      },
      {
        src: "photos/france/saint-ouen.jpg",
        title: "Saint-Ouen Abbey Church",
        location: "Place du Général-de-Gaulle, Rouen",
        year: "1318–1537 (west front 1846–1851)",
        story: [
          "Saint-Ouen was the church of one of the most powerful Benedictine abbeys in Normandy. The current building was begun in 1318 and finished in the 16th century; it is almost as large as the cathedral, and many consider its soaring, light-filled nave even more elegant.",
          "The twin-spired west front in my photo is younger than it looks: it was only completed in the Gothic Revival style between 1846 and 1851, replacing a façade that had never been finished.",
          "Inside is one of the great organs of France, built by Aristide Cavaillé-Coll in 1890. On the day I visited, a photography exhibition was set up along the railings out front."
        ]
      },
      {
        src: "photos/france/croix-de-pierre.jpg",
        title: "Fontaine de la Croix-de-Pierre",
        location: "Croix-de-Pierre quarter, Rouen",
        year: "1517 · rebuilt 19th century",
        story: [
          "The Croix-de-Pierre (“Stone Cross”) quarter takes its name from a stone cross that stood here from 1197; the fountain, first built beside it in 1517, inherited the name.",
          "What you see is a Neo-Gothic copy: when it was rebuilt in the 19th century it was also moved a few metres, while the original Gothic fountain went to the garden of Rouen's Museum of Antiquities. The fountain was destroyed in the fighting of August 1944 and rebuilt again after the war.",
          "It used to be a public fountain where residents fetched water, fed by a nearby spring and a cistern 13 metres underground. With the weekend flea market around it, the square is still the heart of the neighbourhood."
        ]
      },
      {
        src: "photos/france/monument-forains.jpg",
        title: "War Memorial to the Fairground Showmen",
        location: "Rouen",
        year: "1931",
        story: [
          "The curved colonnade reads “AUX FORAINS MORTS GLORIEUSEMENT POUR LA PATRIE 1914–1918” — “To the fairground people who died gloriously for their country.” It is the only First World War memorial in France dedicated to travelling showmen.",
          "After the war, fairground families formed a committee to build a memorial. Turned down by Paris and elsewhere, they chose Rouen, home every autumn to one of France's biggest fairs, the Foire Saint-Romain.",
          "The sculpture is by Maxime Real del Sarte: two lions pull a chariot while a winged Glory raises a laurel crown in one hand and supports a dying soldier with the other. The plaque at the base was added in 1949 for the dead of the Second World War. The memorial was listed as a French historic monument in 2022."
        ]
      }
    ]
  },

  Taiwan: {
    name: "Taiwan",
    flag: "🇹🇼",
    lat: 24.79, lng: 120.99,
    visited: "Hsinchu · National Tsing Hua University",
    intro: "National Tsing Hua University re-established itself in Hsinchu in 1956. Its lakes, bridges and buildings old and new tell the story of a university that journeyed from Beijing to Taiwan.",
    photos: [
      {
        src: "photos/taiwan/chenggong-lake.jpg",
        title: "Chenggong Lake",
        location: "NTHU, Hsinchu",
        year: "Japanese colonial era",
        story: [
          "Chenggong Lake is the largest lake on campus, covering about 3 hectares. It was actually dug during the Japanese colonial era as a reservoir for fire-fighting — before Tsing Hua ever arrived in Hsinchu.",
          "In the university's early years the water was so clear that students fished in it for extra dinner. But with no fresh inflow, decades of silt left it murky.",
          "In 2022, backed by about NT$60 million in alumni donations, the university launched the biggest restoration since its founding in Taiwan: dredging, cleaning the water, and adding a waterside dock, a lakeside path and night lighting — making the lake the heart of campus again."
        ]
      },
      {
        src: "photos/taiwan/kegong-bridge.jpg",
        title: "Kegong Bridge",
        location: "Chenggong Lake, NTHU",
        year: "1965",
        story: [
          "This little wooden-railed bridge leads to the island in Chenggong Lake. It was built in 1965 — the post is still carved with “Built in the 54th year of the Republic of China”.",
          "It was funded by alumnus Chai Ke-bin (class of 1943) in memory of his brother Chai Ke-gong, also a Tsing Hua graduate — hence the name Kegong Bridge.",
          "A small bridge with a story of brotherly love behind it, and a reminder of the alumni who keep giving back to their university."
        ]
      },
      {
        src: "photos/taiwan/zhushi-building.jpg",
        title: "College of Education Building",
        location: "NTHU, Hsinchu",
        year: "2025",
        story: [
          "This striking new building is home to NTHU's Tsing Hua College of Education (Zhushi), with eight floors above ground and two below. It officially opened in October 2025.",
          "The great red beam frames a giant doorway called the “Hongdao Gate” (弘道之門, “spreading the Way”), a symbol of teaching passed down from one generation to the next.",
          "NTHU merged with National Hsinchu University of Education in 2016, and the education faculty stayed on the old Nanda campus. With this building, nearly two thousand students and staff moved to the main campus, ending nine years of being split between two sites."
        ]
      }
    ]
  }
};

/* "Hello" in many languages, floating up from the globe; lat/lng is where each one appears */
const HELLOS = [
  { text: "Hello", lat: 39, lng: -98 },
  { text: "Hello", lat: 53, lng: -1.5 },
  { text: "Bonjour", lat: 46.6, lng: 2.4 },
  { text: "Hola", lat: 40.3, lng: -3.7 },
  { text: "¡Hola!", lat: 23.6, lng: -102.5 },
  { text: "Ciao", lat: 42.8, lng: 12.5 },
  { text: "Hallo", lat: 51.2, lng: 10.4 },
  { text: "Olá", lat: -10.3, lng: -53.2 },
  { text: "Привет", lat: 60, lng: 90 },
  { text: "こんにちは", lat: 36.2, lng: 138.3 },
  { text: "你好", lat: 34, lng: 104 },
  { text: "哈囉", lat: 23.7, lng: 121 },
  { text: "안녕하세요", lat: 36.5, lng: 127.8 },
  { text: "नमस्ते", lat: 22, lng: 79 },
  { text: "مرحبا", lat: 24, lng: 45 },
  { text: "Merhaba", lat: 39, lng: 35 },
  { text: "Γειά σου", lat: 39, lng: 22 },
  { text: "Hej", lat: 62, lng: 15 },
  { text: "สวัสดี", lat: 15.8, lng: 101 },
  { text: "Xin chào", lat: 16, lng: 107.8 },
  { text: "Jambo", lat: 0, lng: 37.9 },
  { text: "Sawubona", lat: -29, lng: 25 },
  { text: "Kia ora", lat: -41, lng: 174 },
  { text: "G'day", lat: -25, lng: 134 },
  { text: "Salam", lat: 32.4, lng: 53.7 },
  { text: "Halo", lat: -2.5, lng: 118 },
  { text: "Kamusta", lat: 12.9, lng: 122 },
  { text: "Sain uu", lat: 46.9, lng: 103.8 },
  { text: "Shalom", lat: 31, lng: 34.9 },
  { text: "Hallå", lat: 64.9, lng: -18 },
  { text: "Aloha", lat: 20.8, lng: -156.3 },
  { text: "Hei", lat: 64, lng: 26 }
];

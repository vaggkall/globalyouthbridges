const englishNames = [
  "Tape measure",
  "Combination square",
  "Spirit level",
  "Laser level",
  "Awl",
  "F-clamp",
  "C-clamp",
  "Quick-grip clamp",
  "Drill/driver",
  "Impact driver",
  "Brad-point bit",
  "Forstner bit",
  "Countersink bit",
  "Masonry bit",
  "Jigsaw",
  "Circular saw",
  "Track saw",
  "Mitre saw",
  "Hand saw",
  "Japanese pull saw",
  "Oscillating multi-tool",
  "Random orbital sander",
  "Belt sander",
  "Sandpaper sheets",
  "220-grit sandpaper",
  "Wood screw",
  "Confirmat screw",
  "Wood chisel",
  "Cabinet connector bolt",
  "Wall plug",
  "Hollow-wall anchor",
  "Concealed hinge",
  "Hex key",
  "Wood glue",
  "Drill-bit tape marker",
  "Table saw blade"
];
const danishNames = [
  "Målebånd",
  "Kombinationsvinkel",
  "Vaterpas",
  "Laserlinjevaterpas",
  "Syl",
  "Skruetvinge",
  "C-tvinge",
  "Hurtigtvinge",
  "Bore-/skruemaskine",
  "Slagskruemaskine",
  "Træbor med centerspids",
  "Forstnerbor",
  "Forsænkerbor",
  "Murbor",
  "Stiksav",
  "Rundsav",
  "Dyksav med føringsskinne",
  "Kap- og geringssav",
  "Håndsav",
  "Japansk træksav",
  "Oscillerende multiværktøj",
  "Excentersliber",
  "Båndsliber",
  "Slibepapir i ark",
  "Slibepapir med korn 220",
  "Træskrue",
  "Confirmatskrue",
  "Stemmejern",
  "Skabssamleskrue",
  "Rawlplug",
  "Hulrumsanker",
  "Skjult hængsel",
  "Unbrakonøgle",
  "Trælim",
  "Tapemarkering på borebit",
  "Bordrundsavsklinge"
];
const rows = [
  [0,"You need to measure the diagonal of a large cabinet carcass to check for squareness.",[1,2,3],"A tape measure can span a cabinet opening that is too large for a framing square to check corner to corner. Measure between the same points on both pairs of opposite corners. If the opposite sides of the cabinet are equal in length, matching diagonals indicate a square opening in plywood, MDF or solid wood."],
  [1,"Mark a perpendicular cutting line across a narrow board.",[0,2,3],"The square head seats against a straight edge of the board and holds the rule at 90° to it. That lets you mark across the face of a narrow board without measuring the angle separately. If a solid-wood edge is bowed or rough, establish a straight reference edge before relying on the mark."],
  [2,"Check whether a single cabinet side is plumb without a projected reference.",[0,1,4],"Place the level's long edge against the cabinet side and read the vial intended for vertical work. A centered bubble shows that the contacted surface is plumb in the direction you are measuring. On a melamine-faced board or solid-wood panel, check that debris or a raised fitting is not holding the level away from the face."],
  [3,"Transfer one horizontal reference height across several walls.",[0,1,2],"A self-leveling line laser projects a horizontal light plane, so the marks it makes on different walls share the same elevation. This is useful when aligning rails or cabinets across a room. The material of the wall does not set the height, but the line must be visible and the laser must be within its self-leveling range."],
  [4,"Make a small starting indentation in timber before drilling.",[10,12,13],"A scratch awl concentrates pressure at a sharp point, leaving a small dimple in the wood. The dimple provides a visible starting point and helps locate a drill bit before it starts cutting. On finished timber or a thin decorative veneer, keep the mark small so the fastener or hole can cover it."],
  [5,"Apply adjustable screw pressure across a glued timber joint.",[6,7,4],"The sliding jaw of an F-clamp gives it a range of openings, and the screw gives fine control as the jaws close. That combination helps bring the two faces of a glued timber joint together. Use pads if the jaws could dent softwood, and follow the adhesive maker's pressure guidance for the joint."],
  [6,"Hold a small workpiece against the edge of a bench in a rigid C-shaped frame. Which clamp has a screw for tightening it?",[5,7,28],"A C-clamp has a rigid frame and a threaded screw that pushes a pad toward the fixed jaw. This provides a compact grip where the workpiece overlaps the bench edge and both jaws can seat securely. Use a protective pad on softwood or a finished surface to spread the pressure."],
  [7,"Temporarily hold a lightweight workpiece using one hand.",[5,6,28],"A trigger clamp advances the moving jaw along the bar with repeated squeezes, so you can keep your other hand on a small wooden workpiece. This makes it useful for temporarily holding parts while you position them. Check the clamp's capacity if the task needs substantial or sustained pressure."],
  [8,"Drive small cabinet screws with an adjustable torque clutch.",[9,20,15],"A drill/driver in screwdriving mode uses an adjustable clutch to limit the torque delivered to the screw. Start low and adjust on an offcut or a test hole, since the useful setting depends on the screw and board. This matters in MDF and particleboard, where overtightening can strip the hole."],
  [9,"Drive a long structural timber screw rated for impact driving.",[8,20,4],"An impact driver adds short rotational blows when the fastener meets resistance. That helps drive a long screw into structural timber, where resistance can rise as more of the thread engages. Use an impact-rated bit and follow the screw manufacturer's instructions for pilot holes, driver type and installation in that timber."],
  [10,"Drill a precise small dowel hole in timber with minimal wandering.",[11,12,13],"The center spur of a brad-point bit locates the hole, and the cutting edges at the rim help cut the wood fibers around it. That makes it useful for locating dowel holes accurately in solid wood. Match the bit diameter to the dowel and test the fit in an offcut of the same stock."],
  [11,"Bore a blind 35 mm hinge cup recess in a cabinet door.",[10,12,13],"A suitable 35 mm Forstner bit cuts a circular, nearly flat-bottomed recess for a matching hinge cup. This leaves the front of a timber or wood-based cabinet door intact if the recess is drilled to the specified depth. Check the hinge template, door thickness and boring depth before drilling."],
  [12,"Create a tapered recess for a flat-head screw.",[10,11,13],"A countersink makes a conical recess that matches the underside of a compatible flat-head screw. In wood, it lets the head sit flush without relying on the screw to crush the surface fibers. Match the countersink angle to the screw head and test the depth, especially on thin veneer or laminate."],
  [13,"Drill an anchor hole in solid brick using a compatible drill.",[10,11,12],"A masonry bit has a cutting tip designed for mineral materials such as brick. Choose the diameter and hole depth specified for the fixing, because its hold depends on the fit in the hole. Follow the bit and fixing instructions for drill mode, since suitable settings can differ between solid brick and more fragile masonry."],
  [14,"Cut a curved opening in a wooden panel.",[15,16,17],"A jigsaw's narrow blade moves up and down, leaving room to steer it around a curve. Use a blade designed for curved cuts and for the panel's material and thickness. Plywood, for example, has thin outer veneers that can splinter, so try the blade on an offcut to see which face comes out cleaner."],
  [15,"Make a long straight rough rip cut in timber using a portable saw without a proprietary rail.",[14,17,20],"A portable circular saw can make a long rip cut along the grain of solid timber. A compatible rip fence or securely positioned straightedge helps keep the shoe traveling in a straight line. Choose a blade suitable for the wood and support the board so the cut cannot close and pinch the blade."],
  [16,"Trim a veneered sheet accurately along a guide rail with a splinter strip.",[14,15,17],"A track saw rides along a guide rail, which steers the cut. The rail's splinter strip supports the surface fibers right next to the blade, which matters on plywood or panels with a thin decorative veneer. Align an intact strip with the cut line, and choose a blade suitable for the facing material."],
  [17,"Produce repeated 45-degree crosscuts in skirting boards.",[14,15,16],"A mitre saw pivots to a set angle and holds the skirting against a fixed fence, so you can repeat a 45° crosscut. Support long pieces to keep them seated, and select a blade suitable for solid pine or MDF. Check the actual corner before cutting the final pieces, since walls may not meet at exactly 90°."],
  [18,"Make a quick manual crosscut using a conventional push-cut saw.",[19,14,20],"A conventional Western hand saw cuts on the push stroke. For a crosscut, teeth intended to sever fibers across the grain generally give a cleaner result than coarse teeth intended for ripping. Support the solid-wood board close to the cut so it does not vibrate or break away as you finish."],
  [19,"Make a fine manual joinery cut using a thin blade that cuts on the pull stroke.",[18,14,20],"A Japanese pull saw puts its blade under tension on the cutting stroke, so it can use a thin blade. A thin blade leaves a narrow kerf, which helps when cutting a small joint in solid wood. On a double-edged ryoba, choose the edge whose teeth match a cut across or along the grain."],
  [20,"Flush-trim a protruding wooden dowel in a confined corner using a powered plunge accessory.",[14,15,17],"An oscillating multi-tool moves a small blade through a short side-to-side arc, so it needs little room around the cut. A compatible flush-cut wood blade can reach a projecting dowel near a corner. Keep the blade parallel to the adjacent surface and protect a finished or veneered face from scratches."],
  [21,"Prepare a broad solid-wood tabletop with less directional sanding marks.",[22,15,20],"A random orbital sander combines rotation with a small orbital movement, so abrasive marks are spread in different directions. That is useful on a broad solid-wood tabletop where straight scratch lines can show through a finish. Use overlapping passes and move through suitable grits to remove scratches left by the previous grit."],
  [22,"Rapidly remove material from a thick solid timber board, not thin veneer.",[21,20,14],"A belt sander runs a continuous abrasive belt in one direction, removing material quickly over the contact area. This suits rough work on thick solid timber, which has material to spare. On veneered board, the thin decorative layer can be sanded through quickly, especially at edges or if the machine pauses."],
  [23,"Smooth a small wooden edge by hand and choose a suitable grit for the job.",[21,22,33],"A piece of sandpaper is small enough to handle precisely on a narrow edge. Wrap it around a firm block if you need to keep a flat edge flat, and choose the grit based on how much material you need to remove. A light touch is particularly important if the edge has thin veneer."],
  [24,"Which pictured abrasive has the grit specified for the final pass: 220?",[23,22,33],"When a finish specifies 220 grit, use an abrasive marked 220 on the scale it calls for. Within a grit system, 220 is finer than common coarse stock-removal grits, so it leaves shallower scratches. Follow the coating's directions for the particular wood and distinguish bare-wood sanding from sanding between coats."],
  [25,"Fasten two solid timber pieces using a conventional threaded wood fastener.",[26,27,28],"A wood screw uses a thread shaped to grip wood fibers. In a solid-wood joint, pick a screw of suitable length and diameter so it grips the receiving piece without breaking through the other side. Follow the maker's pilot-hole guidance, particularly near an end or edge where dense timber can split."],
  [26,"Assemble particleboard cabinet panels using a purpose-designed furniture screw and matching pilot bore.",[25,27,28],"A Confirmat screw has a broad thread designed for furniture joints in boards such as particleboard. Its matching pilot hole gives the shank clearance and lets the threaded section grip the receiving panel. Follow the hardware dimensions for the holes and keep the hole centered in the board's edge."],
  [27,"Pare a thin layer from the side of a rectangular recess in a piece of wood.",[4,11,20],"A wood chisel has a straight cutting edge that can pare a thin shaving from the wall of a recess. This gives good control in solid wood when you work with the grain where possible and take light cuts. Support the workpiece so the recess can be refined without levering against a fragile edge."],
  [28,"Join two predrilled cabinet side panels with a two-part removable through-fastener.",[25,26,27],"The connector bolt screws into a matching threaded sleeve through the two predrilled cabinet sides. The heads draw the panels together, and the threaded parts can be unscrewed when you need to separate them. Match the connector's grip range to the total panel thickness and use properly aligned holes."],
  [29,"Install a compatible screw into a solid masonry hole using an expansion sleeve.",[30,28,26],"In suitable solid masonry, turning the specified screw into a plastic expansion plug pushes the plug against the wall of the drilled hole. The grip depends on the plug, screw, hole and base material. Check the manufacturer's data for solid brick, since a rating for concrete or another substrate cannot be assumed to apply to brick."],
  [30,"Fix a light accessory to hollow plasterboard where no stud is available, using a rated expanding metal fixing.",[29,26,28],"A metal hollow-wall anchor folds or expands behind the plasterboard, giving it a bearing area on the back of the sheet. Use an anchor rated for the board thickness and the load, and check that there is room behind the board for it to expand. Heavy cabinets need suitable structural support."],
  [31,"Fit a cabinet door with hardware hidden when the door is closed.",[32,28,6],"The cup of a concealed hinge sits in a bored recess in the back of the door. Its arm connects to a compatible mounting plate on the cabinet, hiding the hardware when the door is shut. Check the door thickness, overlay and drilling dimensions, especially on thin doors or wood-based panels."],
  [32,"Tighten a furniture screw with a hexagonal socket in its head.",[1,8,31],"A hex key transfers turning force through the six sides of a matching recess in a metal screw head. Use the specified metric or inch size and insert the key fully. A loose-fitting key puts more stress on the corners and can round the recess, which makes the screw harder to remove."],
  [33,"Bond two clean, close-fitting timber surfaces using a suitable adhesive.",[25,29,24],"A suitable wood glue bonds well when it can contact clean, close-fitting timber surfaces. Clamp the parts as directed so they stay in contact while the bond develops. Choose an adhesive rated for the conditions in which the joint will be used, and follow its instructions for assembly time, clamp time and cure."],
  [34,"Add a visible reference mark to a drill bit so you can see when you reach the target depth in a scrap piece of wood.",[10,12,13],"Tape gives you a visible reference on the drill bit. Measure from the tip and stop when the tape reaches the surface of the wood, then check the hole in scrap before drilling the actual part. Tape can shift and cannot stop the bit physically, so use a suitable depth stop if overdrilling would ruin a thin panel."],
  [35,"Identify the toothed cutting part that projects through the table of a table saw.",[23,24,10],"The toothed disc projecting through the table is the part that cuts the material. The correct blade depends on the saw's specified diameter and bore as well as the intended cut and material. A blade intended for ripping timber may give a different edge on veneered sheet goods, so select a blade approved for both the saw and the workpiece. Use the saw's guard and riving knife as instructed."]
];
const danishRows = [
  ["Du skal måle diagonalen i et stort skabskorpus for at se, om det er i vinkel.","Et målebånd kan nå fra hjørne til hjørne i en skabsåbning, der er for stor til at kontrollere med en tømrervinkel. Mål mellem de samme punkter i begge par modstående hjørner. Når de modstående sider er lige lange, viser ens diagonaler, at åbningen er retvinklet, uanset om skabet er lavet af krydsfiner, MDF eller massivt træ."],
  ["Markér en skærelinje vinkelret på kanten af et smalt bræt.","Vinklens anslag hviler mod brættets rette kant og holder linealen i 90° i forhold til den. Så kan du afmærke på tværs af en smal brætflade uden at måle vinklen særskilt. Hvis kanten på et massivt bræt er krum eller ujævn, skal du først finde eller lave en ret kant at måle fra."],
  ["Kontrollér, om en skabsside står i lod uden at bruge en projiceret linje.","Læg vaterpassets lange kant mod skabssiden, og aflæs libellen til lodret måling. En centreret boble viser, at fladen står i lod i den retning, du måler. På en melaminbelagt plade eller en massiv træside skal du sikre, at snavs eller et beslag ikke holder vaterpasset væk fra fladen."],
  ["Overfør den samme vandrette referencehøjde til flere vægge.","En selvnivellerende linjelaser projicerer et vandret lysplan, så linjerne på de forskellige vægge ligger i samme højde. Det er nyttigt, når skinner eller skabe skal flugte på tværs af et rum. Vægmaterialet bestemmer ikke højden, men linjen skal være synlig, og laseren skal stå inden for sit selvnivelleringsområde."],
  ["Lav en lille fordybning i træet, før du borer.","En syl samler trykket i en skarp spids og efterlader en lille fordybning i træet. Fordybningen viser, hvor boret skal placeres, og hjælper med at holde spidsen på stedet ved starten. På overfladebehandlet træ eller tynd dekorfiner bør mærket være så lille, at hullet eller skruen dækker det."],
  ["Læg et justerbart skruetryk på en limet træsamling.","Skruetvingens bevægelige kæbe giver plads til forskellige emnestørrelser, og skruen gør det muligt at justere trykket præcist. Det hjælper med at bringe de to limflader i en træsamling sammen. Brug mellemstykker, hvis kæberne kan lave mærker i blødt træ, og følg limproducentens anbefaling om tryk."],
  ["Hold et lille emne mod kanten af arbejdsbordet med en stiv C-formet ramme. Hvilken tvinge spændes med en skrue?","En C-tvinge har en stiv ramme og en gevindskrue, der presser en trykplade mod den faste kæbe. Den kan holde et emne fast ved bordkanten, når begge kæber kan få sikkert fat. Brug et beskyttende mellemstykke på blødt eller overfladebehandlet træ for at fordele trykket."],
  ["Hold midlertidigt et let emne fast med én hånd.","En hurtigtvinge flytter kæben langs skinnen, når du trykker flere gange på grebet. Så kan du holde et lille træemne på plads med den anden hånd. Det gør tvingen praktisk til midlertidig fastholdelse under tilpasning. Kontrollér tvingens kapacitet, hvis opgaven kræver højt eller vedvarende tryk."],
  ["Skru små skabsskruer i med en justerbar momentkobling.","I skruefunktionen begrænser en justerbar kobling på bore-/skruemaskinen det drejningsmoment, skruen får. Start lavt, og prøv indstillingen på et reststykke eller i et prøvehul, da den afhænger af skruen og pladen. Det er især vigtigt i MDF og spånplade, hvor for hård tilspænding kan ødelægge skruens greb."],
  ["Skru en lang konstruktionsskrue i træ med et værktøj, der giver roterende slag. Skruen er beregnet til det.","En slagskruemaskine giver korte roterende slag, når skruen møder modstand. Det hjælper med lange skruer i konstruktionstræ, hvor modstanden kan stige, efterhånden som mere af gevindet får fat. Brug en bit beregnet til slagskruemaskiner, og følg skrueproducentens anvisninger om forboring og montering i trætypen."],
  ["Bor et præcist, lille hul til en dyvel i træ uden at boret vandrer.","Centreringsspidsen på et træbor holder hullet på plads, og skærene ved kanten hjælper med at skære træfibrene fri rundt om hullet. Det er nyttigt, når dyvelhuller skal placeres præcist i massivt træ. Vælg et bor, der passer til dyvlens diameter, og afprøv pasformen i et reststykke af samme materiale."],
  ["Bor en 35 mm fordybning til et kophængsel i en skabslåge uden at bore igennem.","Et egnet Forstnerbor på 35 mm laver en rund, næsten fladbundet fordybning til et kophængsel i samme størrelse. Forsiden af en skabslåge af træ eller træbaseret plade forbliver hel, når du borer til den angivne dybde. Kontrollér hængslets boreskabelon og lågens tykkelse, før du borer."],
  ["Lav en konisk fordybning til en skrue med undersænket hoved.","Et forsænkerbor laver en kegleformet fordybning, der passer til undersiden af et matchende undersænket skruehoved. I træ kan skruehovedet dermed flugte med overfladen uden at mase træfibrene. Vælg en forsænker med samme vinkel som skruehovedet, og afprøv dybden, især på tynd finer eller laminat."],
  ["Bor et hul til en befæstelse i en massiv mursten med en egnet boremaskine.","Et murbor har en skærespids beregnet til mineralske materialer som mursten. Vælg den diameter og huldybde, der er angivet for befæstelsen, da grebet afhænger af pasformen i hullet. Følg anvisningerne for bor og befæstelse, da boreindstillingen til massiv mursten kan være anderledes end til mere skrøbeligt murværk."],
  ["Sav en buet åbning i en træplade.","Stiksavens smalle klinge bevæger sig op og ned, så den kan styres gennem en kurve. Vælg en klinge til kurvesnit, der passer til pladens materiale og tykkelse. Krydsfiner har f.eks. tynde yderlag, der kan splintre, så prøv klingen på et reststykke for at se, hvilken side der får det pæneste snit."],
  ["Lav et langt, groft snit på langs i træ med en håndholdt sav uden en specialskinne.","En håndholdt rundsav kan lave et langt snit langs årerne i massivt træ. Et passende parallelanslag eller en fastgjort retskinne hjælper med at holde savens sål på en lige linje. Vælg en klinge til materialet, og understøt brættet, så snittet ikke lukker sig om klingen."],
  ["Skær en fineret plade præcist langs en føringsskinne med splintbeskyttelse.","En dyksav følger en føringsskinne, som styrer snittet. Skinnens splintbeskyttelse støtter overfladefibrene lige ved klingen, hvilket er værdifuldt på krydsfiner og plader med tynd dekorfiner. Læg en intakt splintbeskyttelse langs skærelinjen, og vælg en klinge, der passer til overfladematerialet."],
  ["Lav gentagne tværsnit på 45 grader i fodlister.","En geringssav kan drejes til en fast vinkel, mens fodlisten ligger mod anslaget. Det gør det muligt at gentage et tværsnit på 45°. Understøt lange lister, og vælg en klinge til massivt fyrretræ eller MDF. Mål hjørnet før de sidste snit, da væggene ikke altid mødes i præcis 90°."],
  ["Lav et hurtigt tværsnit i hånden med en traditionel sav, der skærer på fremadslaget.","En traditionel vestlig håndsav skærer på fremadslaget. Ved et tværsnit giver tænder beregnet til at overskære fibrene på tværs af årerne som regel et renere resultat end grove tænder til længdesavning. Understøt det massive bræt tæt ved snittet, så det ikke vibrerer eller brækker af ved afslutningen."],
  ["Lav et fint snit til en træsamling med en tynd klinge, der skærer, når du trækker.","En japansk træksav holder klingen under træk på det skærende slag og kan derfor bruge en tynd klinge. En tynd klinge giver et smalt savspor, hvilket er nyttigt ved små samlinger i massivt træ. På en dobbeltsidet ryoba vælges tandsættet efter, om du saver på tværs af eller langs årerne."],
  ["Skær en udstående trædyvel af i plan i et trangt hjørne med en motordrevet dykklinge.","Et oscillerende multiværktøj bevæger en lille klinge frem og tilbage i en kort bue, så det kræver lidt plads omkring snittet. En egnet træskæreklinge til planskæring kan nå en udstående dyvel tæt ved et hjørne. Hold klingen parallelt med fladen, og beskyt finer eller overfladebehandlet træ mod ridser."],
  ["Slib en bred bordplade i massivt træ, så den får færre slibespor i én bestemt retning.","En excentersliber kombinerer rotation med en lille kredsbevægelse, så slibesporene fordeles i forskellige retninger. Det er nyttigt på en bred bordplade i massivt træ, hvor lige ridser kan ses gennem behandlingen. Slib i overlappende baner, og vælg fortløbende kornstørrelser, der fjerner sporene fra det foregående trin."],
  ["Fjern hurtigt materiale fra et tykt bræt i massivt træ.","En båndsliber fører et sammenhængende slibebånd i én retning og fjerner hurtigt materiale i kontaktfladen. Den egner sig til grovslibning på tykt massivt træ, hvor der er materiale at tage af. På finerede plader kan det tynde yderlag hurtigt slibes igennem, især ved kanterne, eller hvis maskinen holdes stille."],
  ["Slib en lille trækant i hånden, og vælg en passende kornstørrelse.","Et stykke slibepapir kan styres præcist på en smal kant. Fold papiret om en fast slibeklods, hvis kanten skal forblive plan, og vælg korn efter, hvor meget materiale du skal fjerne. Et let tryk er især vigtigt, hvis kanten har tynd finer."],
  ["Hvilket af de viste slibemidler har den angivne kornstørrelse til den sidste slibning, korn 220?","Når en overfladebehandling angiver korn 220, skal du bruge slibepapir mærket 220 på den angivne skala. Inden for samme kornsystem er 220 finere end almindelige grove korn til materialefjernelse og efterlader derfor mindre dybe ridser. Følg vejledningen til trætypen, og skeln mellem slibning af bart træ og mellemslibning."],
  ["Saml to stykker massivt træ med en almindelig gevindskrue til træ.","En træskrue har et gevind beregnet til at gribe i træfibrene. Vælg en passende længde og diameter, så skruen får fat i det modtagende træstykke uden at gå igennem bagsiden. Følg fabrikantens anvisninger om forboring, især tæt ved en ende eller kant, hvor tæt træ kan flække."],
  ["Saml skabspaneler af spånplade med en specialskrue til møbler og et passende forboret hul.","En Confirmatskrue har et bredt gevind beregnet til møbelsamlinger i bl.a. spånplade. Det korrekte forborede hul giver plads til skaftet og lader gevindet få greb i den modtagende plade. Brug beslagets boremål, og centrér hullet i pladekanten."],
  ["Fjern et tyndt lag træ fra siden af en rektangulær fordybning.","Et stemmejern har et lige skær, som kan tage en tynd spån fra siden af en fordybning. I massivt træ får du god kontrol med små snit og ved så vidt muligt at arbejde med årerne. Understøt emnet, så du kan tilpasse fordybningen uden at bruge en skrøbelig kant som modhold."],
  ["Saml to forborede skabssider med en todelt, aftagelig gennemgående befæstelse.","Skabssamleskruen skrues ind i en tilhørende gevindbøsning gennem de to forborede skabssider. Hovederne trækker pladerne sammen, og delene kan skrues fra hinanden, hvis skabene skal adskilles. Vælg et beslag til pladernes samlede tykkelse, og sørg for, at hullerne flugter."],
  ["Montér en passende skrue i et hul i massivt murværk ved hjælp af en ekspanderende bøsning.","I egnet massivt murværk presser den angivne skrue en ekspanderende plastplug ud mod borehullets sider. Grebet afhænger af pluggen, skruen, hullet og underlaget. Kontrollér producentens data for massiv mursten, da en belastningsværdi for beton eller et andet underlag ikke nødvendigvis gælder her."],
  ["Montér en let genstand på en hul gipsvæg uden en stolpe bagved med en godkendt ekspanderende metalbefæstelse.","Et metalanker til hulrum folder sig ud bag gipspladen og får en større kontaktflade på bagsiden. Vælg et anker godkendt til pladetykkelsen og belastningen, og kontrollér, at der er plads bag pladen til, at det kan folde sig ud. Tunge skabe kræver en egnet bærende konstruktion."],
  ["Montér en skabslåge med beslag, der er skjult, når lågen er lukket.","Koppen på et skjult hængsel sidder i en boret fordybning på lågens bagside. Hængselarmen sættes på en passende monteringsplade i skabet, så beslaget er skjult, når lågen er lukket. Kontrollér lågens tykkelse, lågens overlap og boremålene, især ved tynde låger eller træbaserede plader."],
  ["Stram en møbelskrue med et sekskantet hul i hovedet.","En unbrakonøgle overfører drejekraft gennem de seks sider i skruehovedets tilsvarende hul. Brug den angivne størrelse i millimeter eller tommer, og før nøglen helt ind. Hvis nøglen har slør, belastes hjørnerne mere og kan blive afrundede, så skruen bliver sværere at løsne."],
  ["Lim to rene træflader, der passer tæt sammen.","En egnet trælim binder godt, når den får kontakt med rene træflader, der passer tæt sammen. Spænd delene sammen som anvist, så fladerne forbliver i kontakt, mens limen binder. Vælg en lim til samlingens brugsforhold, og følg anvisningerne om samlingstid, spændetid og hærdning."],
  ["Sæt en synlig markering på boret, så du kan se, hvornår det når den ønskede dybde i et reststykke træ.","Tape giver et synligt mærke på boret. Mål fra spidsen, stop, når tapen når træets overflade, og kontrollér huldybden i et reststykke, før du borer i selve emnet. Tapen kan rykke sig og stopper ikke boret fysisk, så brug et egnet dybdestop, hvis for dyb boring kan ødelægge en tynd plade."],
  ["Find den tandede del, der stikker op gennem bordet på en bordrundsav og udfører snittet.","Den tandede skive, der stikker op gennem bordet, er den del, som skærer i materialet. Klingen skal passe til savens angivne diameter og centerhul samt til snittet og materialet. En klinge til længdesavning i træ kan give en anden snitkant i finerede plader, så vælg en klinge beregnet til både sav og emne. Brug klingeskærmen og spaltekniven som anvist."]
];
const answerSources = [
  ["RTA Quality Cabinets","https://rtaqualitycabinets.com/blog/cabinet-quality/rta-cabinet-assembly-instructions"],
  ["Starrett","https://www.starrett.com/docs/default-source/user-guides/combination-squares/combination-square-insert---form-955.pdf#page=1"],
  ["STABILA","https://www.stabila.com/files/default/pdf/en/FAQ_Level-check_EN.pdf#page=1"],
  ["STABILA","https://www.stabila.com/en/products/details/lax-600-multi-line-laser-12-v-system.html"],
  ["STANLEY","https://www.stanleytools.com/product/69-122/scratch-awl"],
  ["BESSEY","https://bessey.de/getmedia/8653ed0c-6f27-4c56-85b8-14bd774a26a8/bessey-complete-catalogue-2025__en#page=19"],
  ["BESSEY","https://besseytools.com/en-us/bessey-tools-north-america/products/clamping-tools/c-clamps"],
  ["BESSEY","https://bessey.de/getmedia/8653ed0c-6f27-4c56-85b8-14bd774a26a8/bessey-complete-catalogue-2025__en#page=115"],
  ["DEWALT","https://www.dewalt.com/GLOBALBOM/QU/DCD780B/3/Instruction_Manual/EN/N381783_DCD780.pdf#page=12"],
  ["DEWALT","https://support.dewalt.com/hc/en-us/articles/360012659318-What-is-the-difference-between-an-impact-driver-and-impact-wrench"],
  ["Bosch Professional","https://www.bosch-professional.com/ng/en/pro-wood-brad-point-drill-bit-3089819-ocs-ac/"],
  ["Bosch Professional","https://www.bosch-professional.com/gb/en/wave-forstner-wood-drill-bits-2868437-ocs-ac/"],
  ["Bosch Professional","https://www.bosch-professional.com/gb/en/brad-point-wood-drill-bits-with-countersink-with-hex-shank-2867730-ocs-ac/"],
  ["Bosch Professional","https://www.bosch-professional.com/ma/en/cyl-1-masonry-drill-bits-2868178-ocs-ac/"],
  ["Bosch Professional","https://www.bosch-professional.com/gb/en/t-101-ao-clean-for-wood-jigsaw-blades-2867905-ocs-ac/"],
  ["CCOHS","https://www.ccohs.ca/oshanswers/safety_haz/power_tools/saw_circ.html"],
  ["Festool","https://www.festool.com/accessory/guide-rail-system/guide-systems/guide-rails"],
  ["Makita","https://makitatools.com/products/details/LS1040"],
  ["Lee Valley","https://www.leevalley.com/en-us/discover/woodworking/2020/august/mastering-handsaw-cuts"],
  ["SUIZAN","https://www.suizan.net/blogs/blogs/basics-of-japanese-saws"],
  ["Dremel","https://www.dremel.com/gb/en/p/dremel-multi-max-wood-flush-cut-blade-2615m480ja"],
  ["Festool","https://www.festool.com/knowledge/application-examples/sanding-wooden-surfaces-after-planing"],
  ["Makita","https://makitatools.com/products/details/9403/"],
  ["3M","https://multimedia.3m.com/mws/media/1275243O/sandblaster-brand-quick-reference-guide.pdf#page=1"],
  ["3M","https://www.3m.com/3M/en_US/p/d/v101164035/"],
  ["SPAX","https://spax.us/resources/faq"],
  ["McFeely’s","https://www.mcfeelys.com/confirmat-assembly"],
  ["Lee Valley","https://www.leevalley.com/en-ca/discover/woodworking/2020/may/using-a-bench-chisel"],
  ["Häfele","https://www.marchesironmongery.co.uk/media/hafele/pages/105-59.pdf#page=1"],
  ["fischer","https://www.fischer-international.com/en/products/standard-fixings/plastic-fixings/expansion-plug-sx-plus"],
  ["fischer","https://www.fischer-international.com/en/products/cavity-fixings/board-fixing/metal-cavity-fixing-hm/546124-hm-6-x-37-s-bp-k-nv"],
  ["Blum","https://www.blum.com/us/en/products/hingesystems/clip-top-blumotion/assembly/"],
  ["Wera","https://www.wera.de/en/tools/950-pks-l-key-metric-chrome-plated/"],
  ["USDA Forest Products Laboratory","https://www.fpl.fs.usda.gov/documnts/fplgtr/fplgtr282/chapter_10_fpl_gtr282.pdf"],
  ["PYI","https://www.pyiinc.com/downloads/floor-anchor/floor-anchor-instructions.pdf#page=5"],
  ["CCOHS","https://www.ccohs.ca/oshanswers/safety_haz/woodwork/tbl_saw.html"]
];

const projectQuestions = [
  ["drills", ["You need a clean pilot hole close to the edge of a hardwood cupboard door. Which photographed bit gives the most precise start on your mark?","Du skal bore et rent forboringshul tæt på kanten af en skabslåge i hårdt træ. Hvilket bor på billederne giver den mest præcise start på mærket?"], [
    [["11"],["Brad-point wood bit","Træbor med centerspids"],["The projecting center spur locates the hole before the outer lips start cutting. The lips score the fibers around the opening, helping you keep the edge clean. Check the diameter and try it on an offcut before drilling close to the finished edge.","Centerspidsen fastholder placeringen, før de ydre skær tager fat. Skærene ridser træfibrene langs hullets kant, så kanten bliver renere. Kontrollér diameteren, og prøv på et reststykke, inden du borer tæt på den færdige kant."]],
    [["hss"],["HSS metal bit","Metalbor i HSS"],["The conical point and cutting lips can also cut wood, but this bit lacks the locating spur and rim cutters that make a clean, precisely placed start easier in a furniture repair.","Den koniske spids og skærene kan også bore i træ, men boret mangler den centerspids og de randskær, som gør det lettere at starte rent og præcist ved møbelreparation."]],
    [["14"],["Carbide masonry bit","Murbor med hårdmetalspids"],["The wide carbide insert is shaped for mineral material. It works by breaking up masonry at the tip and is poorly suited to slicing the fibers around a clean hole in hardwood.","Det brede hårdmetalskær er formet til mineralske materialer. Det bryder murværket ved spidsen og egner sig dårligt til at skære fibrene rent rundt om et hul i hårdt træ."]],
  ]],
  ["ceiling", ["A dry living-room ceiling gets strong light from a side window. Which of these finishes will reflect the least light and make small surface irregularities less visible?","Loftet i en tør stue får kraftigt sidelys fra vinduet. Hvilken af disse malinger reflekterer mindst lys og gør små ujævnheder mindre synlige?"], [
    [["silvanol-5"],["Matt paint · sheen 5","Mat maling · glans 5"],["Of these options, sheen 5 is the least reflective and suits an ordinary dry ceiling when the paint is rated for the substrate. Dedicated ceiling paints can go even lower, around sheen 2–3, if you want to minimize glare further.","Af de viste muligheder reflekterer glans 5 mindst lys og passer til et almindeligt tørt loft, når malingen er egnet til underlaget. Særlig loftmaling kan have endnu lavere glans, omkring 2–3, hvis genskin skal dæmpes yderligere."]],
    [["silvanol-10"],["Silk-matt wall paint · sheen 10","Silkemat vægmaling · glans 10"],["Sheen 10 is a reasonable choice for many walls. Here the priority is a muted ceiling in side light, and this finish reflects more light than the sheen 5 option.","Glans 10 egner sig til mange vægge. Her er målet et afdæmpet loft i sidelys, og denne maling reflekterer mere lys end glans 5."]],
    [["silvanol-25"],["Washable wall paint · sheen 25","Vaskbar vægmaling · glans 25"],["This paint is made to stand up to frequent wiping. On a dry ceiling that does not need regular washing, its higher sheen can make reflections and small irregularities more visible.","Malingen tåler hyppig aftørring. På et tørt loft, som sjældent skal vaskes, kan den højere glans gøre genskin og ujævnheder mere synlige."]],
  ]],
  ["kitchen", ["A bathroom wall outside the shower’s wet zone gets humid and needs frequent wiping. Which paint is specifically made for that job?","En badeværelsesvæg uden for bruserens vådzone udsættes for fugtig luft og skal tit tørres af. Hvilken maling er udviklet til den opgave?"], [
    [["kitchen-bath-25"],["Kitchen & Bath acrylic paint · sheen 25","Køkken & Bad akrylmaling · glans 25"],["This formulation is intended for washable kitchen and bathroom walls outside the wet zone. Sheen 25 describes the finish, while the product data establishes where it can be used. Directly wetted shower surfaces require a wet-room system suitable for that location.","Produktet er beregnet til vaskbare køkken- og badeværelsesvægge uden for vådzonen. Glans 25 beskriver overfladen, mens databladet angiver anvendelsen. Ved direkte vandpåvirkning i bruseren kræves et vådrumssystem, der passer til området."]],
    [["basement-25"],["Damp-basement wall paint · sheen 25","Fugtbremsende kældermaling · glans 25"],["The same sheen number can appear on a very different product. This paint belongs to a breathable basement treatment intended for damp masonry, so its label does not specify the repeated wiping use of the Kitchen & Bath product.","Det samme glanstal kan stå på vidt forskellige produkter. Denne maling hører til en diffusionsåben behandling for fugtige kældervægge og har ikke den samme angivne brug til hyppig aftørring som Køkken & Bad."]],
    [["silvanol-5"],["Standard matt wall paint · sheen 5","Almindelig mat vægmaling · glans 5"],["This particular low-sheen paint is intended for ordinary living areas and light cleaning. Some matt paints are rated for humid rooms, so check the intended use and washability on the particular product.","Denne maling med lav glans er beregnet til almindelige opholdsrum og let rengøring. Nogle matte malinger egner sig til fugtige rum, så læs det valgte produkts angivne anvendelse og vaskbarhed."]],
  ]],
  ["paint.png", ["You want a smooth topcoat on the broad face of a cupboard door. Which pictured applicator is most likely to leave a uniform finish with minimal texture?","Du vil have en glat topmaling på skabslågens brede flade. Hvilket redskab giver mest sandsynligt et ensartet resultat med mindst struktur?"], [
    [["smooth-roller"],["Short, dense roller cover","Kort, tæt rullebetræk"],["A short, dense cover applies a more even film on a smooth door and usually leaves less stipple than a long-pile sleeve. Choose a cover compatible with the paint and keep the coat thin and even.","Et kort, tæt betræk fordeler malingen jævnt på en glat låge og efterlader typisk mindre rullestruktur end en langluvet rulle. Vælg et betræk, der passer til malingen, og hold laget tyndt og jævnt."]],
    [["rough-roller"],["Long-pile roller cover","Langluvet rullebetræk"],["Long fibers carry more paint into the hollows of rough walls. On a smooth furniture panel, that same texture can leave an orange-peel finish.","Lange fibre fører mere maling ned i ujævnheder på ru vægge. På en glat møbelflade kan de efterlade appelsinhud."]],
    [["paintbrush"],["Finishing brush","Finishpensel"],["A fine brush is useful in corners and profiles. Using it across the entire flat face can leave overlapping brush marks and make a uniform sheen harder to achieve.","En fin pensel er god i hjørner og profiler. På hele den flade låge kan overlappende penselstrøg give ujævn glans."]],
  ]],
  ["joinery", ["A clean mortise-and-tenon joint on an indoor chair has come apart. It still fits snugly when dry assembled. Which repair preserves the joint without adding visible hardware?","En ren tapforbindelse på en indendørs stol er gået fra hinanden. Delene passer stadig tæt ved prøvesamling. Hvilken reparation bevarer samlingen uden synlige beslag?"], [
    [["34"],["Wood glue and clamping","Trælim og fastspænding"],["Close-fitting, clean wood surfaces allow suitable wood glue to bond along the sides of the joint. Dry-fit it first, clamp it in alignment as directed, and wait for the full cure before putting the chair under load.","Rene træflader, der passer tæt, lader egnet trælim binde langs samlingens sider. Prøvesaml først, spænd delene fast i korrekt stilling efter anvisningen, og vent til limen er helt hærdet, før stolen belastes."]],
    [["26"],["Screw through the face of the joint","Skrue gennem samlingens forside"],["A screw is useful for a joint designed around mechanical fastening. Here it would leave a hole or visible head and can split or weaken the existing tenon if driven in the wrong place.","En skrue er nyttig i en samling, der er beregnet til mekanisk fastgørelse. Her ville den efterlade et hul eller et synligt hoved og kan flække eller svække tappen ved forkert placering."]],
    [["28"],["Chisel the existing mortise wider","Udvid taphullet med et stemmejern"],["A chisel can trim an oversized tenon or clean residue from a recess. Widening a mortise that already fits would remove the contact needed for a reliable glue bond and leave play in the chair joint.","Et stemmejern kan tilpasse en for stor tap eller fjerne rester i hullet. Udvides et hul, der allerede passer, mister man de kontaktflader, som limen skal hæfte på, og samlingen får slør."]],
  ]],
  ["paint.png", ["A sound, smooth laminate cupboard is ready for repainting. Read each photo sequence left to right. Which order gives the new coating the best chance to adhere?","Et intakt, glat laminatskab skal males. Læs billederne fra venstre mod højre. Hvilken rækkefølge giver den nye maling bedst mulighed for at hæfte?"], [
    [["clean-cabinet","primer","paint"],["Clean and prep → adhesion primer → furniture paint","Rengør og klargør → hæftegrunder → møbelmaling"],["Surface preparation removes grease and dust before they can interfere with bonding. Apply a compatible adhesion primer to the prepared surface and respect its recoat time before adding the furniture paint.","Klargøringen fjerner fedt og støv, som ellers hæmmer vedhæftningen. Påfør en egnet hæftegrunder, og overhold dens overmalingstid, før du påfører møbelmalingen."]],
    [["clean-cabinet","paint","primer"],["Clean and prep → furniture paint → adhesion primer","Rengør og klargør → møbelmaling → hæftegrunder"],["The topcoat makes first contact with the slick laminate in this order. A layer of primer placed over the paint cannot improve the paint’s bond underneath.","Her kommer slutmalingen først i kontakt med det glatte laminat. En grunder oven på malingen kan ikke forbedre hæftningen i laget nedenunder."]],
    [["primer","clean-cabinet","paint"],["Adhesion primer → clean and prep → furniture paint","Hæftegrunder → rengør og klargør → møbelmaling"],["Any grease or dust beneath the primer is already trapped at the weakest point. Cleaning after priming cannot remove it and may disturb the primer before it has cured.","Fedt og støv er allerede fanget under grunderen i det svageste lag. Efterfølgende rengøring fjerner det ikke og kan forstyrre grunderen, før den er hærdet."]],
  ]],
  ["fixing-scratches-on-ikea-furniture.png", ["A gouge in a painted cupboard exposes the board beneath. The surface is already clean. Which photo sequence restores the missing material before refinishing?","En dyb ridse i et malet skab blotlægger pladen. Overfladen er allerede ren. Hvilken billedrækkefølge genopbygger det manglende materiale før maling?"], [
    [["fill","24","primer","paint"],["Fill and let dry → sand flush → prime → paint","Spartl og lad tørre → slib plant → grund → mal"],["Press compatible filler into the gouge and let it dry completely. Sand it level without cutting through the surrounding finish, remove the dust, then prime and paint as directed.","Pres egnet spartelmasse ind i ridsen, og lad den tørre helt. Slib den plan uden at slibe gennem overfladen omkring skaden, fjern støvet, og grund og mal efter anvisningerne."]],
    [["24","primer","paint","fill"],["Sand → prime → paint → fill the gouge","Slib → grund → mal → spartl ridsen"],["Sanding can soften raised edges, but it cannot replace missing material. Filler applied last leaves an exposed patch and requires the finish to be redone.","Slibning kan udjævne hævede kanter, men erstatter ikke tabt materiale. Spartelmasse påført til sidst efterlader et synligt felt, som skal efterbehandles."]],
    [["fill","primer","24","paint"],["Fill → prime → sand the repair level → paint","Spartl → grund → slib reparationen plan → mal"],["Level the dried filler before priming. Sanding the repair flat after applying primer can cut through that layer and leave uneven absorption beneath the paint.","Slib den tørre spartelmasse plan, før du grunder. Sliber du den plan bagefter, kan du slibe gennem grunderen og få ujævn sugeevne under malingen."]],
  ]],
  ["fixing-scratches-on-ikea-furniture.png", ["Which close-up shows damage that calls for filler before the cupboard is repainted?","Hvilket nærbillede viser en skade, der bør spartles, før skabet males om?"], [
    [["deep-scratch"],["Gouge through the finish","Dyb ridse gennem overfladen"],["The scratch goes through the finish and leaves a depression in the material. Filler restores the missing volume so the defect does not show through the new paint.","Ridsen går gennem overfladen og efterlader en fordybning i materialet. Spartelmasse erstatter det manglende materiale, så skaden ikke ses gennem den nye maling."]],
    [["surface-scratch"],["Fine surface scratch","Fin overfladeridse"],["This mark affects the finish without showing a clear loss of material. Light preparation and a compatible touch-up or repaint can be enough after testing the surface.","Mærket sidder i overfladen uden et tydeligt tab af materiale. Let klargøring og en egnet pletreparation eller maling kan være nok efter en prøve."]],
    [["clean-cabinet"],["Intact area being cleaned","Intakt flade under rengøring"],["An intact but dirty surface mainly needs cleaning before you assess the finish. Filler would add material where there is no depression to level.","En intakt, snavset flade skal først renses, så man kan vurdere overfladen. Spartelmasse ville tilføje materiale, hvor der ingen fordybning er."]],
  ]],
  ["mirror.jpg", ["Before coating a mirror frame, which pictured preparation protects the glass right up to the edge of the frame?","Hvilken af de viste klargøringer beskytter spejlglasset helt ud til kanten, inden rammen males?"], [
    [["mirror-mask"],["Cover the glass and seal the edge","Dæk glasset og luk langs kanten"],["A rigid cover or paper protects the open area. Tape pressed along the glass-frame boundary closes the gap where paint or spray could creep onto the glass.","Pap eller papir beskytter det åbne felt. Tape presset fast langs samlingen mellem glas og ramme lukker sprækken, hvor maling ellers kan trænge ind."]],
    [["clean-cabinet"],["Wipe the surface","Tør overfladen af"],["Wiping removes contamination but leaves the glass exposed. Use a cover and seal its edges before priming or painting.","Aftørring fjerner snavs, men glasset er stadig udsat. Dæk det til, og luk langs kanterne, før du grunder eller maler."]],
    [["mirror-spray"],["Start spraying the frame","Begynd at sprøjte rammen"],["Spray drifts beyond the visible edge of a pass. A careful aim alone cannot keep the glass clean, especially around the inside corners of a detailed frame.","Sprøjtetågen breder sig uden for strøgets synlige kant. Selv præcis sprøjtning holder ikke glasset rent, især ikke i de indvendige hjørner på en detaljeret ramme."]],
  ]],
  ["mirror.jpg", ["The mirror frame is clean and its glass is masked. Which illustrated coating setup gives you control over carved detail and reduces runs?","Spejlrammen er ren, og glasset er afdækket. Hvilken af de viste metoder giver kontrol i udskæringerne og mindsker risikoen for løbere?"], [
    [["primer","mirror-spray"],["Compatible primer → light spray passes","Egnet grunder → tynde sprøjtelag"],["A compatible primer gives the topcoat a prepared surface. Let it dry as specified, then build color through light passes at the product’s recommended distance so paint does not pool in the carvings.","En egnet grunder klargør overfladen til slutmalingen. Lad den tørre som angivet, og byg farven op i tynde strøg fra den afstand, produktet anbefaler, så malingen ikke samler sig i udskæringerne."]],
    [["mirror-spray","primer"],["Spray the color first → cover it with primer","Sprøjt først farven → dæk den med grunder"],["Primer beneath the color can improve adhesion. Putting it over the finish instead leaves the initial layer bonded directly to the frame and hides the color you wanted.","Grunder under farven kan forbedre vedhæftningen. Ligger den oven på slutlaget, hæfter det første lag direkte på rammen, og grunderen dækker den ønskede farve."]],
    [["primer","rough-roller"],["Primer → load the carved profile with a long-pile roller","Grunder → fyld den udskårne profil med en langluvet rulle"],["A long-pile roller is designed for larger textured areas. On a narrow carving, it can leave paint trapped in recesses while missing the corners of the profile.","En langluvet rulle er lavet til større strukturerede flader. På en smal udskæring kan den efterlade maling i fordybningerne og samtidig springe profilens hjørner over."]],
  ]],
  ["table.jpeg", ["A steel table has already been degreased, but loose rust remains. Which photo sequence prepares it for a coating system rated for steel?","Et stålbord er affedtet, men der sidder stadig løs rust. Hvilken billedrækkefølge klargør bordet til en behandling beregnet til stål?"], [
    [["metal-sand","metal-wipe","metal-paint"],["Remove loose rust → remove dust → coat","Fjern løs rust → fjern støv → mal"],["Removing the loose corrosion exposes a sound surface. Clean off abrasive dust before applying the metal coating system, including primer if that product requires it.","Når løs rust fjernes, får malingen et stabilt underlag. Fjern slibestøvet, før du påfører behandlingen til metal, inklusive grunder hvis produktet kræver det."]],
    [["metal-wipe","metal-sand","metal-paint"],["Wipe → abrade → coat without dusting again","Tør af → slib → mal uden at fjerne slibestøvet"],["Wiping before abrading leaves the dust and loose particles created by abrasion on the table. These can cause roughness or weaken adhesion beneath the coat.","Aftørring inden slibning efterlader det støv og de løse partikler, der opstår ved slibningen. Det kan give en ru overflade eller svække malingens vedhæftning."]],
    [["metal-paint","metal-sand","metal-wipe"],["Coat → abrade the painted surface → wipe","Mal → slib den malede overflade → tør af"],["Paint applied over loose rust is bonded to a failing layer. Abrading afterward damages the fresh coating and leaves it unable to protect the exposed steel.","Maling oven på løs rust hæfter til et ustabilt lag. Slibning bagefter beskadiger den nye behandling, så den ikke længere kan beskytte det blotlagte stål."]],
  ]],
  ["replacing-bicycle-cables.png", ["A new mechanical brake inner cable slides through an outer part that is crushed at a tight bend. Which pictured component should be replaced at that bend?","Et nyt indvendigt bremsekabel løber gennem en del, der er klemt i et skarpt sving. Hvilken af de viste dele skal udskiftes ved svinget?"], [
    [["housing"],["Brake-rated outer housing","Yderkabel beregnet til bremser"],["The lined outer housing guides the inner wire and resists compression when you pull the lever. A crushed section can pinch the inner cable, so replace it with compatible brake housing and route it in a smooth bend.","Yderkablet fører inderkablet og modstår sammenpresning, når grebet trækkes. En klemt sektion kan bremse inderkablet. Brug et kompatibelt bremseyderkabel, og før det i en jævn bue."]],
    [["inner-cable"],["Bare inner cable","Bart inderkabel"],["This wire transmits the lever’s pull. Replacing it leaves the crushed path around it in place, so even a new wire can bind.","Wiren overfører grebets træk. En ny wire fjerner ikke den klemte passage omkring den, så selv et nyt inderkabel kan sætte sig fast."]],
    [["brake-lever"],["Brake lever","Bremsegreb"],["The lever starts the pull at the handlebar. A lever replacement cannot restore the clearance inside damaged housing further along the cable route.","Grebet starter trækket ved styret. Et nyt greb kan ikke genskabe pladsen inde i det beskadigede yderkabel længere fremme."]],
  ]],
  ["replacing-bicycle-cables.png", ["You’re replacing a mechanical brake cable. Which tool makes the cleanest cut in stranded inner wire before you fit its end cap?","Du udskifter et mekanisk bremsekabel. Hvilket værktøj klipper de flertrådede inderwire renest, inden du monterer endehætten?"], [
    [["cable-cutters"],["Bicycle cable cutters","Kabeltang til cykler"],["The jaws cradle the wire and shear the strands together, helping the end stay round and compact. That makes it easier to fit an end cap and keeps stray strands from poking out.","Kæberne omslutter wiren og klipper trådene samlet, så enden forbliver rund og kompakt. Det gør det nemmere at montere endehætten og holde løse tråde inde."]],
    [["pliers"],["Long-nose pliers","Spidstang"],["The long jaws help hold or guide a cable through a tight space. They do not support the whole bundle like a cable cutter, so cutting with unsuitable jaws can flatten or fray the wire.","De lange kæber kan holde eller føre en wire på et trangt sted. De støtter ikke hele bundtet som en kabeltang, så et uegnet snit kan klemme eller flosse wiren."]],
    [["hex-keys"],["Hex keys","Unbrakonøgler"],["A hex key fits a matching recessed fastener such as a cable anchor bolt. It can loosen or tighten the bolt but has no jaws to cut the cable.","En unbrakonøgle passer i en skrue med tilsvarende indvendig sekskant, f.eks. en kabelbolt. Den kan løsne eller spænde bolten, men har ingen kæber til at klippe wiren."]],
  ]],
  ["hydraulic-and-mechanical-bicycle-brakes.png", ["You’ve been asked to replace a steel inner cable on a disc brake. Which pictured assembly has the external cable and actuating arm you should be looking for?","Du skal skifte en stålwire på en skivebremse. Hvilken af de viste enheder har den udvendige wire og aktiveringsarm, du skal lede efter?"], [
    [["brake-caliper"],["Cable-operated disc caliper","Mekanisk skivebremsekaliber"],["A mechanical caliper has a cable secured to an external arm. Pulling that arm moves the brake mechanism, so you can trace the cable all the way from the lever to its anchor.","En mekanisk kaliber har en wire fastgjort til en udvendig arm. Når trækket flytter armen, aktiveres bremsen, så du kan følge wiren fra grebet til kabelankeret."]],
    [["hydraulic-caliper"],["Hydraulic disc caliper","Hydraulisk skivebremsekaliber"],["The closed hose carries brake fluid to the caliper. There is no inner wire or external cable anchor to replace on this hydraulic connection.","Den lukkede slange fører bremsevæske til kaliberen. Der er ingen inderwire eller udvendigt kabelanker, som skal skiftes ved denne hydrauliske forbindelse."]],
    [["gear-mech"],["Rear derailleur","Bagskifter"],["A cable-operated derailleur may also have an exposed wire, but it sits at the cassette and moves the chain between gears. It does not actuate the brake rotor.","En kabelstyret bagskifter kan også have en synlig wire, men sidder ved kassetten og flytter kæden mellem gearene. Den aktiverer ikke bremseskiven."]],
  ]],
  ["replacing-bicycle-cables.png", ["You’ve fitted a new mechanical brake cable. Which pictured check should you do before the bike goes back into use?","Du har monteret en ny mekanisk bremsewire. Hvilken af de viste kontroller skal du udføre, inden cyklen tages i brug?"], [
    [["brake-lever"],["Squeeze the lever and check the brake","Træk i grebet og kontrollér bremsen"],["With the bike stationary, squeeze the lever firmly. Make sure the housing is seated, the cable stays secure, the brake stops the wheel, and it releases without persistent rubbing. Follow the brake maker’s checks before riding.","Træk grebet fast til, mens cyklen står stille. Kontrollér, at yderkablet sidder i bund, wiren bliver siddende, bremsen stopper hjulet og slipper igen uden vedvarende slæb. Følg producentens kontrolpunkter før kørsel."]],
    [["gear-mech"],["Run the gears through their range","Skift gennem alle gear"],["Shifting checks the derailleur and its cable. A smooth gear change says nothing about whether the brake has enough travel or whether its newly fitted cable will slip under load.","Gearskift kontrollerer bagskifteren og dens wire. Velfungerende gear viser ikke, om bremsen har tilstrækkelig vandring, eller om den nye bremsewire glider under belastning."]],
    [["pump-gauge"],["Check tire pressure","Kontrollér dæktrykket"],["Correct pressure helps the bike handle properly, but it does not put any load on the brake cable. Test the brake mechanically before relying on it.","Det rette dæktryk hjælper cyklens køreegenskaber, men belaster ikke bremsewiren. Kontrollér bremsen mekanisk, før du regner med den."]],
  ]],
  ["bike-care-in-rain-and-road-salt.png", ["A cleaned commuter bike still shifts roughly. Before buying a cassette, which pictured tool checks whether the chain has worn past its specified limit?","En rengjort pendlercykel skifter stadig ujævnt. Hvilket værktøj viser, om kæden er slidt forbi den angivne grænse, inden du køber en kassette?"], [
    [["chain-wear-gauge"],["Chain wear gauge","Kædeslidmåler"],["The gauge spans several links to check for wear across a defined length. Use the limit specified for the drivetrain and gauge, then inspect the cassette if a new chain still skips.","Måleren spænder over flere led og kontrollerer sliddet over en bestemt længde. Brug grænsen for gearsystemet og måleren, og kontrollér kassetten, hvis en ny kæde stadig springer."]],
    [["pump-gauge"],["Tire pressure gauge","Dæktryksmåler"],["This gauge measures air pressure at the valve. It cannot tell whether wear inside chain joints has increased the distance between rollers.","Måleren viser lufttrykket ved ventilen. Den kan ikke vise, om slid i kædens led har øget afstanden mellem rullerne."]],
    [["hex-keys"],["Hex keys","Unbrakonøgler"],["A hex key can adjust or remove compatible fittings. It has no reference length for measuring chain wear, so it cannot tell you whether the chain needs replacing.","En unbrakonøgle kan justere eller fjerne passende beslag. Den har ingen referencelængde til at kontrollere kædeslid og kan derfor ikke vise, om kæden skal skiftes."]],
  ]],
  ["cutting-safely.png", ["A salvaged plywood panel needs a curved opening, and you already have a suitable starter hole. Which pictured saw can follow the curve?","En genbrugsplade af krydsfiner skal have en buet åbning, og der er allerede et egnet starthul. Hvilken af de viste save kan følge buen?"], [
    [["15"],["Jigsaw","Stiksav"],["Its narrow reciprocating blade is made for changes in direction. Choose a curve-cutting blade suitable for the plywood and make a test cut on scrap to check splintering.","Den smalle frem- og tilbagegående klinge kan skifte retning. Vælg en klinge til buesnit, der passer til krydsfineren, og prøv på et reststykke for at vurdere flossede kanter."]],
    [["16"],["Circular saw","Rundsav"],["The broad rigid disc cuts straight. Turning it inside a curved cut can bind the blade, and it cannot safely follow the tight arc of this opening.","Den brede, stive klinge skærer lige. Vrides den i et buet snit, kan den sætte sig fast, og den kan ikke følge åbningens tætte bue sikkert."]],
    [["20"],["Japanese pull saw","Japansk træksav"],["The thin blade makes accurate straight cuts from an accessible edge. Its long blade and manual stroke are not suited to following a closed curve inside a starter hole.","Den tynde klinge laver præcise lige snit fra en tilgængelig kant. Den lange klinge og håndbevægelsen egner sig ikke til at følge en lukket bue inde fra et starthul."]],
  ]],
  ["cutting-safely.png", ["While setting up a jig, one hand is holding a small offcut in alignment. Which pictured clamp can advance and grip with repeated squeezes of the other hand?","Når du opstiller en skabelon, holder den ene hånd et lille reststykke på plads. Hvilken af de viste tvinger kan arbejde sig frem og gribe ved gentagne tryk med den anden hånd?"], [
    [["08"],["Trigger clamp","Hurtigtvinge med aftrækker"],["The trigger drives the movable jaw along its bar one step at a time. That lets you hold alignment with your free hand while securing the workpiece before machining.","Aftrækkeren flytter den bevægelige kæbe frem langs skinnen ét trin ad gangen. Du kan holde placeringen med den frie hånd, mens du spænder emnet fast før bearbejdning."]],
    [["06"],["F-clamp","Skruetvinge"],["The sliding jaw gives a useful adjustment range, and the screw applies controlled pressure after you position both jaws. This pictured design does not advance through repeated trigger squeezes.","Glidekæben giver et godt spænd, og skruen giver justerbart tryk, når kæberne er placeret. Den viste model rykker ikke frem ved gentagne tryk på en aftrækker."]],
    [["07"],["C-clamp","C-tvinge"],["The rigid frame grips securely when the jaws can reach around the workpiece. Closing the clamp means turning its screw through the required travel, which is slower for this alignment task.","Den stive ramme griber sikkert, hvis kæberne kan nå rundt om emnet. Tvingens skrue skal drejes hele vejen ind, hvilket er langsommere under denne placering."]],
  ]],
  ["cutting-safely.png", ["You need a long straight trim cut on a veneered cupboard panel. Which pictured saw is designed to ride on a rail with a splinter strip against the cut line?","Du skal trimme en fineret skabsplade med et langt, lige snit. Hvilken af de viste save er lavet til at køre på en føringsskinne med flosbeskyttelse langs snitlinjen?"], [
    [["17"],["Track saw","Dyksav med føringsskinne"],["The saw registers on its matching rail while the strip supports the veneer right by the blade. On scrap, confirm the rail edge corresponds to the cut and check which setup gives the cleanest face.","Saven føres af sin skinne, mens flosbeskyttelsen støtter fineren helt tæt ved klingen. Kontrollér på et reststykke, at skinnekanten svarer til snittet, og se, hvilken opsætning der giver den reneste flade."]],
    [["16"],["Standard portable circular saw","Almindelig håndrundsav"],["A standard circular saw can make a straight cut against a separate guide. The pictured saw is not shown with a matched rail system and splinter strip, the features specified in this question.","En almindelig rundsav kan skære lige langs et separat anlæg. Den viste sav har ikke den tilhørende føringsskinne med flosbeskyttelse, som opgaven efterspørger."]],
    [["15"],["Jigsaw","Stiksav"],["A jigsaw is useful for curves and small openings, but its narrow blade can deflect during a long cut. It does not give the same support or straightness as the specified rail setup.","En stiksav er nyttig til buer og små åbninger, men den smalle klinge kan vige i et langt snit. Den giver ikke samme støtte eller rethed som den beskrevne føringsskinne."]],
  ]],
  ["drills", ["A pilot hole is already drilled in a wooden repair. Which pictured cutter makes the shallow, tapered seat needed to bring a flat-head screw flush?","Forboringshullet i træet er allerede lavet. Hvilket af de viste bor laver den lave, koniske forsænkning, der får en skrue med undersænket hoved til at flugte?"], [
    [["13"],["Countersink bit","Forsænkerbor"],["A countersink cuts a cone that matches the underside of a compatible screw head. Stop at a shallow depth and test the fit so you do not cut unnecessarily deep into the surface.","Et forsænkerbor skærer en kegle, der passer til undersiden af skruehovedet. Stop tidligt, og prøv skruen, så du ikke skærer unødigt dybt i overfladen."]],
    [["12"],["Forstner bit","Forstnerbor"],["This cutter makes a cylindrical recess with a nearly flat bottom. That suits some inset fittings, but the sides do not match a screw head with a tapered underside.","Dette bor laver en cylindrisk fordybning med næsten flad bund. Det passer til visse indbyggede beslag, men siderne passer ikke til et kegleformet skruehoved."]],
    [["11"],["Brad-point wood bit","Træbor med centerspids"],["This bit places a clean, straight-sided hole in wood. It could make the pilot hole, but it does not flare the mouth into a tapered seat.","Dette bor laver et præcist hul med lige sider i træ. Det kunne lave forboringshullet, men udvider ikke åbningen til en kegleformet forsænkning."]],
  ]],
];

const language = {
  "en": {
    "q": "Challenge {n} of {total} · Score {score}",
    "done": "Finished! {score} / {total} correct",
    "right": "Correct!",
    "wrong": "Not quite."
  },
  "da": {
    "q": "Opgave {n} af {total} · Point {score}",
    "done": "Færdig! {score} / {total} rigtige",
    "right": "Rigtigt!",
    "wrong": "Ikke helt."
  }
};

const photoDirectory = new URL('../../images/repair-and-recycle/game/', document.currentScript.src);
const danish = document.documentElement.lang === 'da';
const copy = language[danish ? 'da' : 'en'];
const toolNames = danish ? danishNames : englishNames;
const guideDirectory = new URL('../../images/repair-and-recycle/gallery/', document.currentScript.src);
const languageIndex = danish ? 1 : 0;
const $ = id => document.getElementById(id);
const bitSource = ['Bosch DIY', 'https://www.bosch-diy.com/gb/en/all-about-diy/encyclopedia/guide-to-drills'];

const questionSources = {
  drills: bitSource,
  ceiling: ['Silvan', 'https://www.silvan.dk/guides/indendoers-projekter/hvilken-maling-skal-du-vaelge'],
  kitchen: ['Dyrup / Silvan', 'https://webassets.silvan.dk/resources/Assets/75880_2325_Datablad.pdf#page=1'],
  joinery: answerSources[33],
  screws: ['Silvan', 'https://www.silvan.dk/produkter/vaerktoej-maskiner-isenkram/soem-skruer-beslag/skruer/'],
  drivers: ['Bosch DIY', 'https://www.bosch-diy.com/gb/en/all-about-diy/article/types-of-drills'],
  square: ['Rockler', 'https://www.rockler.com/learn/building-upper-kitchen-cabinets'],
  stain: ['Dyrup / Silvan', 'https://www.silvan.dk/produkt/dyrup-loft--vaegmaling-ekstra-spaerrende-02-hvid-45-l-2860-2017097'],
  stud: ['Bosch DIY', 'https://www.bosch-diy.com/gb/en/p/universaldetect-0603681301']
};
const local = pair => pair[languageIndex];
const photoURL = name => new URL(/^\d+$/.test(name) ? name + '.jpg' : 'project/' + name + '.jpg', photoDirectory).href;
const photoNumber = id => String(id + 1).padStart(2, '0');
const photoDescriptions = {
  'silvanol-5': ['Silvanol Væg 5 tin', 'Spand med Silvanol Væg 5'],
  'silvanol-10': ['Silvanol Væg 10 tin', 'Spand med Silvanol Væg 10'],
  'silvanol-25': ['Silvanol Væg 25 tin', 'Spand med Silvanol Væg 25'],
  'kitchen-bath-25': ['Dyrup Køkken & Bad 25 tin', 'Spand med Dyrup Køkken & Bad 25'],
  'basement-25': ['Dyrup Fugtbremsende 25 tin', 'Spand med Dyrup Fugtbremsende 25'],
  'stain-blocker': ['Dyrup Ekstra Spærrende 02 tin', 'Spand med Dyrup Ekstra Spærrende 02'],
  'pan-screw': ['Screw with a rounded top and flat underside to the head', 'Skrue med afrundet hoved og flad underside'],
  'stud-detector': ['Handheld sensor with a screen and a round opening for a pencil mark', 'Håndholdt sensor med skærm og rundt hul til en afmærkning'],
  '09': ['Power tool with a three-jaw chuck and a numbered ring', 'Elværktøj med borepatron og en nummereret ring'],
  '10': ['Compact power tool with a short quick-change hex socket', 'Kompakt elværktøj med en kort, sekskantet bitholder'],

  '11': ['Spiral bit with a needle-like center point and two raised outer tips', 'Spiralbor med tynd centerspids og to hævede yderspidser'],
  '12': ['Round cutting head with a short center point and circular rim', 'Rundt borehoved med kort centerspids og cirkulær rand'],
  '13': ['Short conical cutting head on a narrow shank', 'Kort, kegleformet skær på et smalt skaft'],
  '14': ['Spiral bit with a broad, flat insert across the tip', 'Spiralbor med et bredt, fladt skær på tværs af spidsen'],
  hss: ['Spiral bit with a low conical tip and two cutting lips', 'Spiralbor med lav, konisk spids og to skær'],
  'smooth-roller': ['White roller with a short, dense surface', 'Hvid rulle med kort, tæt overflade'],
  'rough-roller': ['Blue and white roller with long loose fibers', 'Blå og hvid rulle med lange, løse fibre'],
  paintbrush: ['Flat bristles on a narrow wooden handle', 'Flade børster på et smalt træskaft'],
  'clean-cabinet': ['Gloved hand holding a cloth on a cupboard', 'Handske med en klud på et skab'],
  primer: ['Can marked primer', 'Dåse mærket grunder'],
  paint: ['Roller applying a fresh coat to the cupboard', 'Rulle påfører et nyt lag på skabet'],
  fill: ['Spatula applying material to a small hole', 'Spartel påfører materiale i et lille hul'],
  '24': ['Sheets of abrasive paper', 'Ark med slibepapir'],
  'deep-scratch': ['Gouge with a dark line through the finish', 'Dyb ridse med en mørk linje gennem overfladen'],
  'surface-scratch': ['Thin pale line on a smooth surface', 'Tynd lys linje på en glat overflade'],
  'mirror-mask': ['Paper and tape covering a mirror inside its frame', 'Papir og tape dækker spejlet inde i rammen'],
  'mirror-spray': ['Person holding a spray can above a frame', 'Person holder en spraydåse over en ramme'],
  'metal-sand': ['Gloved hand rubbing metal with abrasive paper', 'Handske sliber metal med slibepapir'],
  'metal-wipe': ['Hand wiping a steel leg with a cloth', 'Hånd tørrer et stålben af med en klud'],
  'metal-paint': ['Person applying a dark coat to a tabletop', 'Person påfører et mørkt lag på en bordplade'],
  housing: ['Coil of thick black tubing', 'Rulle med en tyk sort slange'],
  'inner-cable': ['Coil of thin silver wire', 'Rulle med tynd sølvfarvet wire'],
  'cable-cutters': ['Blue-handled tool with curved cutting jaws', 'Blåt værktøj med buede skærekæber'],
  'hex-keys': ['Set of L-shaped metal tools', 'Sæt med L-formede metalværktøjer'],
  pliers: ['Tool with long, narrow jaws', 'Værktøj med lange, smalle kæber'],
  'brake-lever': ['Handlebar lever being squeezed', 'Greb på styret trækkes ind'],
  'brake-caliper': ['Disc assembly with a silver wire entering an exterior arm', 'Skiveenhed med en stålwire ind i en udvendig arm'],
  'hydraulic-caliper': ['Disc assembly with a sealed black hose', 'Skiveenhed med lukket sort slange'],
  'gear-mech': ['Mechanism beside the rear sprockets', 'Mekanisme ved de bageste tandhjul'],
  'chain-wear-gauge': ['Flat stepped tool placed across several chain rollers', 'Fladt værktøj med trin lagt over flere kæderuller'],
  'pump-gauge': ['Round dial with a needle and pressure scale', 'Rund viser med nål og trykskala'],
};

function makeToolQuestion(id) {
  const [, prompt, others] = rows[id];
  return {
    id,
    question: danish ? danishRows[id][0] : prompt,
    choices: [id, ...others].map(choiceId => ({
      photos: [photoNumber(choiceId)],
      label: toolNames[choiceId],
      explanation: danish ? danishRows[choiceId][1] : rows[choiceId][3]
    })),
    source: answerSources[id]
  };
}

function makePhotoQuestion([guide, question, choices]) {
  return {
  question: local(question),
  choices: choices.map(([photos, label, explanation]) => ({
    photos,
    label: local(label),
    explanation: local(explanation)
  })),
  source: questionSources[guide] ?? [danish ? 'Projektets billedguide' : 'Project illustrated guide', new URL(guide, guideDirectory).href]
  };
}

const projectDeck = projectQuestions.map(makePhotoQuestion);
const workshopDeck = [
  makePhotoQuestion(["screws", ["You’re fixing a thin metal bracket to a cabinet side. Its holes are flat and have no countersink. Which screw head is shaped to bear flat on the bracket?","Du monterer et tyndt metalbeslag på en skabsside. Hullerne er flade og uden forsænkning. Hvilket skruehoved er formet til at ligge plant mod beslaget?"], [
    [["pan-screw"],["Pan-head wood screw","Træskrue med panhoved"],["The broad, flat underside bears on the bracket around the hole, spreading the clamping force. Use a diameter and length suitable for the bracket and the cabinet side.","Den brede, flade underside ligger mod beslaget rundt om hullet og fordeler trykket. Vælg diameter og længde efter beslaget og tykkelsen på skabssiden."]],
    [["26"],["Countersunk wood screw","Undersænket træskrue"],["Its tapered underside is designed to sit in a matching conical recess and finish flush. In a thin, flat hole, contact concentrates near the inner edge and can distort the bracket as you tighten it.","Den koniske underside er beregnet til at ligge plant i en tilsvarende forsænkning. I et tyndt, fladt hul samles trykket tæt ved kanten og kan deformere beslaget ved tilspænding."]],
    [["27"],["Confirmat furniture screw","Confirmatskrue til møbler"],["The broad thread and thick shank are designed for joining wood-based panels in a matching pilot bore. Choose it for that furniture joint geometry, where the head and bore are prepared to suit the fitting.","Det brede gevind og tykke skaft er lavet til at samle træbaserede plader i et passende forboringshul. Brug den til en sådan samling, hvor hul og hoved passer sammen."]],
  ]]),
  makeToolQuestion(4),
  makePhotoQuestion(["drivers", ["A long, impact-rated timber screw gets harder to turn as it enters a reclaimed beam. Which pictured tool adds short twisting blows to keep the screw turning?","En lang træskrue godkendt til slagskruetrækker bliver sværere at dreje ind i en genbrugsbjælke. Hvilket værktøj giver korte slag i drejeretningen for at holde skruen i gang?"], [
    [["10"],["Impact driver","Slagskruetrækker"],["An impact driver adds bursts of torque in the direction of rotation when resistance rises. Use an impact-rated bit and follow the screw instructions for pilot holes and installation.","En slagskruetrækker giver korte drejeimpulser, når modstanden stiger. Brug en slagfast bit, og følg skruens anvisninger om forboring og montering."]],
    [["09"],["Drill/driver with adjustable clutch","Bore-/skruemaskine med justerbar kobling"],["The drill/driver provides continuous rotation. Its adjustable clutch can limit torque when you seat small screws or work with soft boards. That control is different from the twisting blows the question asks about.","En bore-/skruemaskine drejer kontinuerligt. Den justerbare momentkobling kan begrænse kraften ved små skruer og bløde plader. Det er en anden funktion end de roterende slag i spørgsmålet."]],
    [["33"],["Hand-operated hex key","Manuel unbrakonøgle"],["The key transfers hand torque to a matching internal hex socket. It gives direct control for compatible furniture fasteners, but provides no powered torque pulses for this long timber screw.","Nøglen overfører håndkraft til en tilsvarende indvendig sekskant. Den giver direkte kontrol ved passende møbelskruer, men leverer ingen motordrevne drejeslag til den lange træskrue."]],
  ]]),
  makeToolQuestion(2),
  makePhotoQuestion(["square", ["A loose cupboard frame has equal opposing sides, but the door gaps are uneven. Before fixing the back panel, which tool lets you check the entire opening by comparing corner-to-corner distances?","Et løst skabskorpus har lige lange modstående sider, men fugerne rundt om lågen er skæve. Hvilket værktøj kan kontrollere hele åbningen fra hjørne til hjørne, inden bagpladen fastgøres?"], [
    [["01"],["Tape measure","Målebånd"],["Measure both diagonals between the same reference points. With straight sides and equal opposite lengths, equal diagonals show that the opening is square. Adjust the frame before fastening the back if the diagonals differ.","Mål begge diagonaler fra de samme referencepunkter. Ved rette sider og lige lange modstående sider viser ens diagonaler, at åbningen er retvinklet. Ret korpusset op, før bagpladen fastgøres, hvis målene er forskellige."]],
    [["02"],["Combination square","Kombinationsvinkel"],["This tool checks whether two edges meet at a right angle where it is held. Its short rule does not compare the two full diagonals of a cupboard opening.","Vinklen kontrollerer, om to kanter mødes vinkelret der, hvor den holdes. Den korte lineal måler ikke skabsåbningens to fulde diagonaler."]],
    [["03"],["Spirit level","Vaterpas"],["The bubble compares an edge with horizontal or vertical. A level edge alone says little about whether the far corners of an unsupported cabinet frame have shifted.","Libellen sammenligner en kant med vandret eller lodret. En vandret kant siger i sig selv ikke, om de fjerne hjørner i det løse skabskorpus har flyttet sig."]],
  ]]),
  makePhotoQuestion(["stain", ["A brown water stain keeps showing through a repainted ceiling. The leak has been fixed and the substrate is fully dry. What coating addresses the stain before it can bleed through again?","Et brunt vandskjold trænger stadig igennem et nymalet loft. Lækagen er udbedret, og underlaget er helt tørt. Hvilken behandling modvirker, at skjoldet trænger igennem igen?"], [
    [["stain-blocker"],["Stain-blocking primer and finish","Spærrende grunder og færdigmaling"],["A product specified for blocking old water stains isolates discoloration on a sound, dry ceiling. Check its instructions for stubborn marks, since some stains need a separate compatible blocking primer first.","Et produkt, der er beregnet til at spærre gamle vandskjolder, isolerer misfarvningen på et fast og tørt loft. Læs anvisningen ved genstridige skjolder, da nogle kræver en separat, kompatibel spærregrunder først."]],
    [["silvanol-5"],["Ordinary matt wall paint · sheen 5","Almindelig mat vægmaling · glans 5"],["Low sheen can reduce glare and brush marks on a ceiling, but it does not tell you whether the paint blocks stains. The discoloration can still migrate through an ordinary finish.","Lav glans kan dæmpe genskin fra loftet, men viser ikke, om malingen spærrer skjolder. Misfarvningen kan stadig trænge igennem en almindelig maling."]],
    [["kitchen-bath-25"],["Washable kitchen and bathroom paint","Vaskbar køkken- og badeværelsesmaling"],["Washability is useful on humid-room walls outside the wet zone. It is a different property from blocking an old water stain, so choose a product explicitly rated for stain isolation.","Vaskbarhed er nyttig på fugtige rums vægge uden for vådzonen. Det er en anden egenskab end at spærre en gammel vandskjold, så vælg et produkt med angivet spærrende virkning."]],
  ]]),
  makeToolQuestion(32),
  makeToolQuestion(18),
  makePhotoQuestion(["stud", ["A cabinet rail needs to fasten into timber studs behind plasterboard. Which tool can help locate the studs before you lay out the holes?","En skabsskinne skal fastgøres i trælægter bag gipsplader. Hvilket værktøj kan hjælpe med at finde lægterne, inden hullerne markeres?"], [
    [["stud-detector"],["Wall scanner with wood mode","Vægscanner med træfunktion"],["A scanner with a wood setting detects changes behind the plasterboard that may indicate a stud. Scan several times from both sides and corroborate the positions before drilling. A scanner does not rule out hidden pipes or wires.","En scanner med træfunktion registrerer ændringer bag gipspladen, som kan vise en lægte. Scan flere gange fra begge sider, og kontrollér placeringerne, før du borer. En scanner kan ikke udelukke skjulte rør eller ledninger."]],
    [["04"],["Laser level","Linjelaser"],["A laser projects a straight reference across the surface and helps align the rail after you know where to attach it. It cannot detect what is behind the plasterboard.","En laser kaster en lige referencelinje på væggen og hjælper med at justere skinnen, når fastgørelsespunkterne er fundet. Den kan ikke registrere noget bag gipspladen."]],
    [["03"],["Spirit level","Vaterpas"],["The vial helps set the rail horizontal and check whether it stays level during tightening. It has no way to detect the timber frame behind the finished wall.","Libellen gør det lettere at sætte skinnen vandret og kontrollere den under tilspænding. Den kan ikke registrere trærammen bag den færdige væg."]],
  ]]),
  makeToolQuestion(26),
  makeToolQuestion(27),
  makeToolQuestion(28),
  makeToolQuestion(29),
  makeToolQuestion(30),
  makeToolQuestion(31),
  makeToolQuestion(34),
];
const beginnerWorkshopIndexes = new Set([0,1,2,3,6,7,8]);
let deck, position, score, locked;

function shuffle(values) {
  const shuffled = [...values];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function format(template) {
  const values = {n: Math.min(position + 1, deck.length), total: deck.length, score};
  return template.replace(/\{(\w+)\}/g, (_, key) => values[key]);
}

function start() {
  const level = $('level').value;
  const projectPool = level === 'beginner' ? projectDeck.slice(0, 13)
    : level === 'intermediate' ? projectDeck.slice(13)
    : level === 'advanced' ? [] : projectDeck;
  const workshopPool = level === 'beginner'
    ? workshopDeck.filter((_, index) => beginnerWorkshopIndexes.has(index))
    : level === 'intermediate'
      ? workshopDeck.filter((_, index) => !beginnerWorkshopIndexes.has(index))
      : workshopDeck;
  deck = [...projectPool, ...workshopPool];
  position = 0;
  score = 0;
  show();
}

function show() {
  locked = false;
  $('status').textContent = format(copy.q);
  $('bar').max = deck.length;
  $('bar').value = position;
  $('options').replaceChildren();
  $('feedback').replaceChildren();
  $('next').hidden = true;
  if (position === deck.length) {
    $('question').textContent = format(copy.done);
    return;
  }
  const {question, choices, source} = deck[position];
  const correct = choices[0];
  const sequence = correct.photos.length > 1;
  $('question').textContent = question;
  $('options').className = sequence ? 'options--sequence' : '';
  const cards = shuffle(choices).map((choice, index) => {
    const letter = String.fromCharCode(65 + index);
    const button = document.createElement('button');
    const photos = document.createElement('span');
    const label = document.createElement('span');
    button.type = 'button';
    button.className = 'option';
    photos.className = 'option-photos';
    label.textContent = letter;
    for (const [photoIndex, name] of choice.photos.entries()) {
      if (photoIndex > 0) {
        const arrow = document.createElement('span');
        arrow.textContent = '→';
        arrow.setAttribute('aria-hidden', 'true');
        photos.append(arrow);
      }
      const photo = document.createElement('img');
      photo.alt = photoDescriptions[name] ? local(photoDescriptions[name])
        : toolNames[Number(name) - 1];
      photo.src = photoURL(name);
      photos.append(photo);
    }
    button.append(photos, label);
    $('options').append(button);
    return {button, choice, letter, label};
  });
  for (const card of cards) {
    card.button.onclick = () => {
      if (locked) return;
      locked = true;
      const right = card.choice === correct;
      if (right) score++;
      const result = document.createElement('p');
      result.className = 'feedback-result';
      result.textContent = (right ? copy.right : copy.wrong) + ' ' + correct.label;
      const explanations = document.createElement('ul');
      explanations.className = 'feedback-choices';
      for (const {button, choice, letter, label} of cards) {
        button.disabled = true;
        label.textContent = letter + ' · ' + choice.label;
        const item = document.createElement('li');
        const title = document.createElement('strong');
        const paragraph = document.createElement('p');
        title.textContent = label.textContent;
        paragraph.textContent = choice.explanation;
        if (choice === correct) {
          button.classList.add('correct');
          title.textContent += danish ? ' · Rigtigt svar' : ' · Correct answer';
        } else if (choice === card.choice) {
          button.classList.add('wrong');
          title.textContent += danish ? ' · Dit svar' : ' · Your answer';
        }
        item.append(title, paragraph);
        explanations.append(item);
      }
      const [publisher, url] = source;
      const reference = document.createElement('a');
      reference.className = 'feedback-source';
      reference.href = url;
      reference.target = '_blank';
      reference.rel = 'noopener noreferrer';
      reference.textContent = (danish ? 'Kilde · ' : 'Source · ') + publisher;
      $('feedback').replaceChildren(result, explanations, reference);
      $('status').textContent = format(copy.q);
      $('bar').value = position + 1;
      $('next').hidden = false;
      result.tabIndex = -1;
      result.focus();
    };
  }
}

$('next').onclick = () => {
  position++;
  show();
  $('question').focus();
};
$('restart').onclick = () => {
  start();
  $('question').focus();
};
$('level').onchange = start;
start();
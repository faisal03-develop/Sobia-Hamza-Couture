// Site content: edit coats, handwork notes and wedding-day advice here.

const PHONE=""; // live site: "923070650032" sends straight to the studio

// k = the coat's folder in assets/images/coats (front, close-up and back photos). x = where the coat sits across the front photo
const COATS=[
{k:'birds-and-elephants',x:.5,n:'Birds and elephants',d:'Birds on the shoulders, deer at the waist and two rows of elephants above the hem, in gold and silver thread on black.',w:'Good for the Barat, or a brother who wants to be remembered.'},
{k:'paisley-collar',x:.49,n:'Paisley collar',d:'Ivory jacquard with a raised, beaded paisley collar that runs to a point on the chest. The same work covers both cuffs.',w:'Good for the Barat or a formal Nikah.'},
{k:'gold-vine-on-velvet',x:.51,n:'Gold vine on velvet',d:'Black velvet with flowering branches in gold on the shoulders, sleeves and waist, and gold crest buttons.',w:'Good for the Walima or a winter Barat.'},
{k:'gold-medallions',x:.49,n:'Gold medallions',d:'Rows of gold medallions from collar to hem, with small sequins scattered on the black between them.',w:'Good for the Mehndi or a stage entrance.'},
{k:'ivory-garden',x:.38,n:'Ivory garden',d:'A climbing vine in tan and red over ivory cloth, with gold buttons and a red pocket square.',w:'Good for the Nikah and daytime photographs.'},
{k:'black-diamonds',x:.54,n:'Black diamonds',d:'A quilted diamond weave with a beaded flower in every other diamond. The back is left plain.',w:'Good for the Walima.'},
{k:'beaded-stripe',x:.44,n:'Beaded stripe',d:'Narrow black tube beads set at a slant, in lines from the collar to the hem. They flash as you walk.',w:'Good for the Walima, or an evening reception.'},
{k:'black-chevron',x:.52,n:'Black chevron',d:'Zigzag lines of black beads and thread over the whole coat, shown here with a red and gold turban.',w:'Good for the Barat with a red turban, the Walima without.'},
{k:'all-over-black-beadwork',x:.5,n:'All-over black beadwork',d:'A lattice of small black beads and sequins from collar to cuff to hem, front and back.',w:'Good for the Walima.'}];

// The opening stage, in order. Each needs stage, stage-lit and swatch photos in its folder
const HERO=['paisley-collar','birds-and-elephants','gold-medallions','ivory-garden','gold-vine-on-velvet'];

// Magnifier. s = photo inside assets/images/coats. a = where the glass starts
const WORK=[
{s:'paisley-collar/close-up',a:[.47,.32],n:'Raised paisley',d:'Cord, beads and thread built up in layers until the collar stands off the cloth.'},
{s:'birds-and-elephants/close-up',a:[.24,.60],n:'Gold and silver animals',d:'Each bird, deer and elephant is filled with rows of shiny thread that follow its shape.'},
{s:'gold-vine-on-velvet/close-up',a:[.62,.55],n:'Gold branches',d:'Twisted stems, filled leaves and small flowers on black velvet.'},
{s:'beaded-stripe/close-up',a:[.40,.27],n:'Slanted tube beads',d:'Black on black. You only see them when the light moves.'},
{s:'paisley-collar/cuff',a:[.36,.46],n:'The cuff',d:'The collar’s paisley again, wrapped round the wrist where every handshake shows it.'}];

// Event, coat (needs a day photo), look, advice, brothers and father
const DAYS=[
['Mehndi','gold-medallions','Loud and bright','Gold medallions that catch the coloured lights.','Plain kurtas with a waistcoat in one shared colour.'],
['Nikah','ivory-garden','Calm and formal','Ivory with a light vine, made for daylight.','White or cream shalwar kameez, simple waistcoat.'],
['Barat','paisley-collar','The full statement','A heavily worked collar and cuffs, with a turban to match the bride.','Prince coats, one shade quieter than the groom.'],
['Walima','all-over-black-beadwork','Evening black','Black beads on black cloth. A crystal-work tuxedo is the other choice.','Dark three-piece suits.']];

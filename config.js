// ===== EDIT YOUR WEDDING DETAILS HERE. Leave "" for anything not yet decided. =====
window.CONFIG = {
  bride: "Dilini", groom: "Budhwin", year: 2027,
  weddingDate: "",            // e.g. "2027-05-14"  (Sri Lanka time)
  ceremonyTime: "", receptionTime: "",   // e.g. "9:30 AM"
  venue: "Mapakada Village Hotel", place: "Mahiyanganaya, Sri Lanka",
  mapsUrl: "",                // paste a verified Google Maps link
  googleFormUrl: "",          // e.g. https://docs.google.com/forms/d/e/XXXX/viewform
  googleFormEntryId: "",      // e.g. entry.123456789 (name field)
  whatsappNumber: "",         // international, digits only e.g. 94771234567
  rsvpDeadline: "", dressCode: "", contact: "",
  musicFile: "assets/audio/romantic-background.mp3", musicDefault: "ask",
  defaultLang: "en",
  photos: {
    y2022: "assets/images/2022-first-year.jpg", fourth: "assets/images/2026-fourth-year.jpg",
    fourth2: "assets/images/university-memory-01.jpg", proposal: "assets/images/convocation-proposal.jpg",
    day1: "assets/images/university-memory-02.jpg", day2: "assets/images/university-memory-03.jpg"
  },
  text: {
    en: {
      title:"THE GOLDEN PROMISE", tag:"A LOVE STORY THAT FOUND ITS FOREVER.", open1:"Some stories begin with a meeting.", open2:"Ours began with a friendship.",
      enter:"ENTER OUR STORY", ask:"Would you like to experience our story with music?", withMusic:"ENTER WITH MUSIC", silent:"CONTINUE SILENTLY",
      intro:"Five years ago, we began as university friends. Somewhere along the journey, friendship became love, ordinary days became unforgettable memories, and two individual dreams became one shared future.",
      chapters:[
        {k:"2022 · WHERE IT ALL BEGAN",h:"Some of the most beautiful stories begin without us knowing where they will lead.",t:"2022. Two young students, one university and countless possibilities. What began as a friendship slowly became something more meaningful. Among lectures, shared experiences, little adventures and ordinary university days, they found a connection that would grow into a beautiful journey.",img:"y2022",alt:"Dilini and Budhwin in 2022, during their first year at the University of Moratuwa"},
        {k:"WHEN FRIENDSHIP BECAME LOVE",h:"Somewhere between friendship and forever, we found each other.",t:"It was never only about the special days. It was about the laughter, the little moments, the shared experiences, the support and the comfort of having each other through every part of university life."},
        {k:"GROWING TOGETHER",h:"Two journeys. One beautiful story.",t:"Through changing seasons of university life, new experiences and dreams for the future, we continued to choose each other. The years brought growth, memories and a love that became an important part of our lives."},
        {k:"2026 · LOOK HOW FAR WE HAVE COME",h:"From the first year to the final year, we grew together.",t:"Four years, countless memories, challenges, achievements and shared dreams. We had grown from the young students we once were, and our journey together had become one of the most beautiful parts of our university life.",img:"fourth",img2:"fourth2",alt:"Dilini and Budhwin at the 2026 University of Moratuwa batch photo day"}
      ],
      pk:"CONVOCATION", ph:"One graduation. One unforgettable question. One forever.", pt:"On a day that celebrated one chapter of our lives, another beautiful chapter began. Amid the joy of graduation and the memories we had created together, came a question that would change our future. A moment that made our journey even more special.", palt:"Dilini showing her ring on convocation day, with Budhwin",
      fk:"2027 · OUR FOREVER BEGINS", fh:"From university friends to partners for life.", ft:"What began as a friendship in our university days has grown into a love we want to carry through every chapter of life. We have shared dreams, memories and milestones. Now, with grateful hearts and excitement for the future, we are ready to begin our forever.",
      now:"AND NOW, WE WOULD LOVE YOU TO BE PART OF OUR NEXT CHAPTER.", next:"OUR NEXT CHAPTER BEGINS.",
      dear:"Dear {n},", noGuest:"Dear Friends and Family,",
      inv:{individual:"Together with our families, we invite you to celebrate our wedding.",couple:"Together with our families, we invite both of you to celebrate our wedding.",family:"Together with our families, we invite you and your family to celebrate our wedding.",group:"Together with our families, we invite all of you to celebrate our wedding.",none:"Together with our families, we invite you to celebrate our wedding."},
      seats:{1:"Invitation for 1 guest",n:"Invitation for {c} guests"},
      cd:"COUNTING THE MOMENTS UNTIL OUR FOREVER BEGINS.", units:["DAYS","HOURS","MINUTES","SECONDS"],
      dh:"THE CELEBRATION", cer:"Ceremony", cerT:"A traditional Sri Lankan Poruwa ceremony in the outdoor hotel garden overlooking Mapakada Wewa.", rec:"Reception", recT:"A daytime reception at Mapakada Village Hotel.",
      date:"Date",tba:"To be announced",time:"Time",dress:"Dress code",deadline:"Kindly reply by",contact:"Contact",
      loc:"THE VENUE", map:"OPEN IN GOOGLE MAPS", mapSoon:"Map link coming soon", rsvp:"RSVP", rsvpT:"We would be so happy to know if you can join us.", form:"RSVP VIA GOOGLE FORM", wa:"RSVP VIA WHATSAPP", soon:"Coming soon",
      waMsg:"Hello! This is {n}. I would like to RSVP to Dilini & Budhwin's wedding.",
      thanks:"Every beautiful journey becomes more meaningful because of the people who walk beside us.", thanks2:"Thank you for being part of our story.", thanks3:"We cannot wait to celebrate the beginning of our forever with you.", love:"With love,",
      musicOn:"Pause music", musicOff:"Play music", noMusic:"Music not added yet", top:"Back to top"
    },
    si: {
      title:"THE GOLDEN PROMISE", tag:"සදාකාලයක් සොයාගත් ආදර කතාවක්.", open1:"සමහර කතා ආරම්භ වන්නේ හමුවීමකිනි.", open2:"අපේ කතාව ආරම්භ වූයේ මිත්‍රත්වයකිනි.", enter:"අපගේ කතාවට පිවිසෙන්න", ask:"සංගීතයත් සමඟ අපගේ කතාව අත්විඳීමට කැමතිද?", withMusic:"සංගීතය සමඟ පිවිසෙන්න", silent:"නිහඬව ඉදිරියට යන්න",
      intro:"වසර පහකට පෙර අපි විශ්වවිද්‍යාල මිතුරන් ලෙස ආරම්භ කළෙමු. ගමනේ කිසියම් තැනක දී මිත්‍රත්වය ආදරය බවට පත් වූ අතර, සාමාන්‍ය දවස් අමතක නොවන මතකයන් බවට ද, අපගේ වෙන් වෙන් සිහින එක් හවුල් අනාගතයක් බවට ද පත් විය.",
      chapters:[
        {k:"2022 · සියල්ල ඇරඹුණු තැන",h:"ලස්සනම කතා සමහරක් ආරම්භ වන්නේ ඒවා අප රැගෙන යන තැන නොදැනය.",t:"2022. තරුණ සිසුන් දෙදෙනෙක්, එක් විශ්වවිද්‍යාලයක්, අසීමිත හැකියාවන්. මිත්‍රත්වයක් ලෙස ආරම්භ වූ දෙය කෙමෙන් වඩා අර්ථවත් දෙයක් බවට පත් විය. දේශන, හවුල් අත්දැකීම්, කුඩා වික්‍රමයන් සහ සාමාන්‍ය විශ්වවිද්‍යාල දිනයන් අතර, ලස්සන ගමනක් බවට වර්ධනය වන බැඳීමක් ඔවුන් සොයාගත්තා.",alt:"2022 දී, විශ්වවිද්‍යාලයේ පළමු වසරේ දිලිනි සහ බුද්ධ්වින්"},
        {k:"මිත්‍රත්වය ආදරය බවට පත් වූ වේලාව",h:"මිත්‍රත්වය සහ සදාකාලිකත්වය අතර කොතැනක හෝ, අපි එකිනෙකා සොයාගත්තෙමු.",t:"මෙය කිසි දිනෙක විශේෂ දවස් ගැන පමණක් නොවීය. එය සිනහව, කුඩා මොහොත, හවුල් අත්දැකීම්, සහාය සහ විශ්වවිද්‍යාල ජීවිතයේ සෑම අදියරකම එකිනෙකා සමඟ සිටීමේ සැනසීම ගැන විය."},
        {k:"එකට වැඩෙමින්",h:"ගමන් දෙකක්. ලස්සන කතාවක්.",t:"විශ්වවිද්‍යාල ජීවිතයේ වෙනස් වන කාලවල, නව අත්දැකීම් සහ අනාගත සිහින අතර, අපි එකිනෙකා තෝරා ගනිමින් සිටියෙමු. වසර ගෙවී යද්දී වර්ධනයත්, මතකත්, අපගේ ජීවිතයේ වැදගත් කොටසක් බවට පත් වූ ආදරයත් ලැබුණා."},
        {k:"2026 · අපි පැමිණි දුර බලන්න",h:"පළමු වසරේ සිට අවසන් වසර දක්වා, අපි එකට වැඩුණෙමු.",t:"වසර හතරක්, අසීමිත මතක, අභියෝග,ජයග්‍රහණ සහ හවුල් සිහින. අපි වරක් සිටි තරුණ සිසුන්ගෙන් වර්ධනය වී සිටි අතර, අපගේ ගමන විශ්වවිද්‍යාල ජීවිතයේ ලස්සනම කොටස් අතරට එක් විය.",alt:"2026 මොරටුව විශ්වවිද්‍යාල කණ්ඩායම් ඡායාරූප දිනයේ දිලිනි සහ බුද්ධ්වින්"}
      ],
      pk:"උපාධි ප්‍රදානෝත්සවය", ph:"එක් උපාධියක්. අමතක නොවන එක් ප්‍රශ්නයක්. එක් සදාකාලයක්.", pt:"අපගේ ජීවිතයේ එක් පරිච්ඡේදයක් සමරන දවසක, තවත් ලස්සන පරිච්ඡේදයක් ආරම්භ විය. උපාධි සතුට සහ අප එකට ගොඩනැගූ මතක මැද, අපගේ අනාගතය වෙනස් කරන ප්‍රශ්නයක් ඇසුණා. අපගේ ගමන තවත් විශේෂ කළ මොහොතක්.", palt:"උපාධි ප්‍රදානෝත්සව දිනයේ මුද්ද පෙන්වන දිලිනි සහ බුද්ධ්වින්",
      fk:"2027 · අපගේ සදාකාලිකත්වය ඇරඹේ", fh:"විශ්වවිද්‍යාල මිතුරන්ගෙන් ජීවිත සහකරුවන් දක්වා.", ft:"විශ්වවිද්‍යාල දිනවල මිත්‍රත්වයක් ලෙස ඇරඹුණු දෙය, ජීවිතයේ සෑම පරිච්ඡේදයකටම රැගෙන යාමට කැමති ආදරයක් බවට වර්ධනය වී ඇත. අපි සිහින, මතක සහ සන්ධිස්ථාන බෙදා ගත්තෙමු. දැන්, කෘතඥ හදවතින් සහ අනාගතය ගැන උනන්දුවෙන්, අපගේ සදාකාලිකත්වය ආරම්භ කිරීමට අපි සූදානම්.",
      now:"දැන්, අපගේ ඊළඟ පරිච්ඡේදයේ කොටසක් වන්නැයි අපි ඔබට ආදරයෙන් ආරාධනා කරමු.", next:"අපගේ ඊළඟ පරිච්ඡේදය ඇරඹේ.",
      dear:"ආදරණීය {n},", noGuest:"ආදරණීය හිතවතුනි,",
      inv:{individual:"අපගේ පවුල් දෙපිරිස සමඟ එක්ව, අපගේ මංගල උත්සවය සමරන්නට ඔබට ආදරයෙන් ආරාධනා කරමු.",couple:"අපගේ පවුල් දෙපිරිස සමඟ එක්ව, අපගේ මංගල උත්සවය සමරන්නට ඔබ දෙපළටම ආදරයෙන් ආරාධනා කරමු.",family:"අපගේ පවුල් දෙපිරිස සමඟ එක්ව, අපගේ මංගල උත්සවය සමරන්නට ඔබටත් ඔබේ පවුලටත් ආදරයෙන් ආරාධනා කරමු.",group:"අපගේ පවුල් දෙපිරිස සමඟ එක්ව, අපගේ මංගල උත්සවය සමරන්නට ඔබ සැමටම ආදරයෙන් ආරාධනා කරමු.",none:"අපගේ පවුල් දෙපිරිස සමඟ එක්ව, අපගේ මංගල උත්සවය සමරන්නට ඔබට ආදරයෙන් ආරාධනා කරමු."},
      seats:{1:"ආරාධිතයන් 1 දෙනෙකු සඳහා",n:"ආරාධිතයන් {c} දෙනෙකු සඳහා"},
      cd:"අපගේ සදාකාලිකත්වය ඇරඹෙන තුරු මොහොත ගණන් කරමින්.", units:["දින","පැය","මිනිත්තු","තත්පර"],
      dh:"උත්සවය", cer:"මංගල පෝරුව", cerT:"මාපකඩ වැව දැකගත හැකි හෝටලයේ එළිමහන් උද්‍යානයේ පැවැත්වෙන සාම්ප්‍රදායික පෝරුව චාරිත්‍රය.", rec:"රැස්වීම", recT:"මාපකඩ ගම්මාන හෝටලයේ දිවා කාලයේ පැවැත්වෙන සත්කාරය.",
      date:"දිනය",tba:"ඉදිරියේ දී දැනුම් දෙනු ඇත",time:"වේලාව",dress:"ඇඳුම් රටාව",deadline:"කරුණාකර මෙතෙක් දැනුම් දෙන්න",contact:"සම්බන්ධතා",
      loc:"උත්සව ස්ථානය", map:"GOOGLE MAPS හි විවෘත කරන්න", mapSoon:"සිතියම් සබැඳිය ඉදිරියේ දී", rsvp:"පැමිණීම තහවුරු කිරීම", rsvpT:"ඔබට අප සමඟ එක්වීමට හැකිදැයි දැන ගැනීමට අපි සතුටු වෙමු.", form:"GOOGLE FORM මගින්", wa:"WHATSAPP මගින්", soon:"ඉදිරියේ දී",
      waMsg:"ආයුබෝවන්! මම {n}. දිලිනි සහ බුද්ධ්වින්ගේ මංගල උත්සවයට පැමිණීම ගැන දැනුම් දීමට කැමතියි.",
      thanks:"අප සමඟ ගමන් කරන අයගේ නිසා සෑම ලස්සන ගමනක්ම වඩා අර්ථවත් වේ.", thanks2:"අපගේ කතාවේ කොටසක් වීම ගැන ස්තූතියි.", thanks3:"අපගේ සදාකාලිකත්වයේ ආරම්භය ඔබ සමඟ සමරන්නට අපි බලා සිටිමු.", love:"ආදරයෙන්,",
      musicOn:"සංගීතය නවත්වන්න", musicOff:"සංගීතය වාදනය කරන්න", noMusic:"සංගීත ගොනුව තවම එක් කර නැත", top:"ඉහළට"
    }
  }
};

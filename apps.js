/*! © 2026 Trubotshow. All rights reserved. Trubot™, the Trubot character and Trubotshow™ belong to Trubotshow. Not open source: no license is granted. https://trubotshow.com/rights.html */
/* =========================================================
   앱 목록 — 새 앱을 만들면 여기에 하나 추가(또는 예시 자리 하나를 교체)하면 끝!
   홈과 앱 목록, 상세 페이지가 이 정보를 함께 사용해요. tagline은 기능을 짧게 적어 주세요.

   status (상태):
     "live"  = 출시됨 (links.appStore 에 App Store 주소를 넣어 주세요)
     "soon"  = 곧 출시
     "build" = 만드는 중
     "idea"  = 아이디어 단계
   model (3D 모양):
     "dice"  = Trudice: 주사위 두 개 (흰색, 파인 눈)가 떠다녀요
     "egg"   = Eggs: 종이판에 담긴 갈색 계란 4개
     "case"  = 아이디어 박스 (출시 전 앱) — 무광 흰 큐브, 6면에 아이콘이 점점이 파여 있고 어두워지면 상자마다 다른 색으로 빛나요
               icon: "bulb" | "q" | "bang" | "heart" | "play" | "moon" | "note" | "drop"
                     | "wave" | "lines" | "dots" | "plus" | "clock" | "o"
   wall (앱을 누르면 Trubot 뒤 LED 벽에 뜨는 그림 — 안 적으면 벽에는 아무것도 안 떠요):
     wall: { image: "apps/사진.jpg" }      사진 한 장
     wall: { video: "apps/영상.mp4" }      영상 (소리 없이 반복 재생)
   shots: ["apps/아이디/1.jpg", …] 앱 페이지에서 옆으로 넘기는 스크린샷 (세로 폰 화면, 폭 560px jpg). 맥처럼 가로 화면이면 wideShots: true
   platform: "iPhone & iPad" 처럼 앱 페이지의 App Store 버튼 옆에 적는 기기
   links.privacy: 그 앱만의 개인정보 처리방침 페이지. 앱마다 따로 만들고(예: privacy-eggs.html) 그 주소를 App Store에 등록해요.
     privacy.html 은 Trudice 것으로 심사에 등록돼 있어서 주소도 내용도 바꾸면 안 돼요.
   placeholder: true 인 것은 자리를 채우려고 넣은 가짜 예시예요. 진짜 앱이 생기면 하나씩 바꿔 주세요.
   ========================================================= */
window.TRUBOT_APPS = [
  // newest first; not out yet goes last
  {
    id: "clothescall",
    name: "Clothes Call",
    status: "live",
    model: "case", icon: "q",
    color: "#3366ff",
    thumb: "apps/clothescall.png",
    tagline: "Plan outfits with a 360° lookbook.",
    desc: "Film yourself turning once in an outfit, spin the look with a finger, and pick what to wear tomorrow.",
    links: { appStore: "https://apps.apple.com/app/id6845085398", support: "support.html", privacy: "privacy-clothescall.html" },
    platform: "iPhone",
    shotAlts: [
      "What to wear? Five outfits with Leather & Lace in front.",
      "Give it a spin. View the same outfit from the front, side, and back.",
      "Plan ahead. Pick a date for an outfit on the calendar.",
      "Record a spin. Film a turn or add a photo or video.",
      "All four seasons. Browse outfits in the closet.",
      "Find the right look. Tag an outfit by season and occasion."
    ],
    shots: ["apps/clothescall/1.jpg", "apps/clothescall/2.jpg", "apps/clothescall/3.jpg", "apps/clothescall/4.jpg", "apps/clothescall/5.jpg", "apps/clothescall/6.jpg"],
    detail: {
      intro: "Put on an outfit and film yourself turning once. Your iPhone cuts you out of the background and makes a look you can spin with your finger.",
      sections: [
        { title: "One turn", body: "Film with the front or back camera, or import a video. A single photo works too: tap the person to lift them out." },
        { title: "Spin it", body: "Drag to turn, flick to let it glide. It goes round without end and follows your finger." },
        { title: "What to wear", body: "Plan a look for today, tomorrow or any date. The top of the screen shows TODAY, TOMORROW or how long since you last wore it." },
        { title: "Runway and closet", body: "Your looks stand in a row in a lit studio, or three to a row in the closet. Filter by season and occasion." },
        { title: "30 looks free", body: "Clothes Call+, bought once, lets you make up to 300." },
        { title: "Nothing leaves your iPhone", body: "Made on your iPhone with Apple's Vision. No generative AI, no sign-up, no ads. The video you film is deleted once the look is made." }
      ]
    }
  },

  {
    id: "lifecard",
    name: "Life Card",
    status: "live",
    model: "case", icon: "dots",
    color: "#1a8ff0",
    thumb: "apps/lifecard.png",
    tagline: "See your life as a grid of fading lights.",
    desc: "Your whole life on one glass card. Every second, one light goes out.",
    links: { appStore: "https://apps.apple.com/app/id6841567057", support: "support.html", privacy: "privacy-lifecard.html" },
    platform: "iPhone",
    shots: ["apps/lifecard/1.jpg?v=1.0", "apps/lifecard/2.jpg?v=1.0", "apps/lifecard/3.jpg?v=1.0", "apps/lifecard/4.jpg?v=1.0", "apps/lifecard/5.jpg?v=1.0", "apps/lifecard/6.jpg?v=1.0"],
    detail: {
      intro: "Enter your name, your birthday and the day you hope to live to. Every year becomes a tile of light; the years behind you have gone dark.",
      sections: [
        { title: "No numbers", body: "The front only shows, quietly, that time is passing." },
        { title: "Go in", body: "Tap from your whole life to this year, this month, today, this minute, down to the second ticking now." },
        { title: "A real object", body: "Ray-traced glass in a photo studio. Six colors of light, five materials." },
        { title: "Life Card +", body: "One purchase adds up to 30 D-day cards. Nothing leaves your iPhone." }
      ]
    }
  },

  {
    id: "earthtalk",
    name: "Earthtalk",
    status: "live",
    model: "case",
    color: "#f2f2f7",
    thumb: "apps/earthtalk.png",
    tagline: "Translate face-to-face conversations.",
    desc: "A translator you put between two people. Speak, and your words cross the middle as light, in their language.",
    links: { appStore: "https://apps.apple.com/app/id6838726437", support: "support.html", privacy: "privacy-earthtalk.html" },
    platform: "iPhone",
    shots: ["apps/earthtalk/1.jpg", "apps/earthtalk/2.jpg", "apps/earthtalk/3.jpg", "apps/earthtalk/4.jpg", "apps/earthtalk/5.jpg", "apps/earthtalk/6.jpg"],
    detail: {
      intro: "Put your iPhone between you and someone else. Speak, and your words cross the screen in their language.",
      sections: [
        { title: "Face to face", body: "Each of you gets half the screen, turned to face you." },
        { title: "Nine languages", body: "Korean, English, Japanese, Chinese, Spanish, French, German, Vietnamese and Thai." },
        { title: "Text and photos", body: "Type, or point the camera at a sign or a menu." },
        { title: "Offline and private", body: "Works offline with downloaded languages. Nothing leaves your iPhone." }
      ]
    }
  },

  {
    id: "backoff",      // the address given to the App Store: keep it, though the app is now called Tech Neck Alert
    name: "Tech Neck Alert",
    status: "live",
    model: "case", icon: "o",
    color: "#5ef4dc",
    thumb: "apps/backoff.png?v=1.2",
    tagline: "Your notch glows if you slouch.",
    desc: "When your neck creeps toward the screen, a soft color glows around your MacBook's notch.",
    links: { appStore: "https://apps.apple.com/app/id6834271182", support: "support.html", privacy: "privacy-backoff.html" },
    platform: "Mac",
    shots: ["apps/backoff/1.jpg?v=1.2", "apps/backoff/2.jpg?v=1.2", "apps/backoff/3.jpg?v=1.2", "apps/backoff/4.jpg?v=1.2", "apps/backoff/5.jpg?v=1.2", "apps/backoff/6.jpg?v=1.2", "apps/backoff/7.jpg?v=1.2"],
    wideShots: true,
    detail: {
      intro: "When your neck creeps toward the screen, a soft color glows around your MacBook's notch. Sit up and it fades away.",
      sections: [
        { title: "Slouch, and it glows", body: "Green, then yellow, then slowly a deep orange. No pop-ups, no nagging. Your work stays right where it is." },
        { title: "Set up in seconds", body: "Sit up straight once and click. It remembers your good posture." },
        { title: "Made to be quiet", body: "It lives in the menu bar, with the sound off until you turn it on. Need a break? Rest for 10 minutes." },
        { title: "Private by design", body: "Every 5 minutes it takes a two-second look, then turns the camera off. Every frame is checked on your Mac and thrown away." },
        { title: "Tech Neck Alert +", body: "One purchase: check more often, extra sensitivity, and your posture history." },
        { title: "Good to know", body: "On Macs without a notch, the color glows from the top edge of the screen. It's a reminder, not a medical device. Previously called Back Off." }
      ]
    }
  },

  {
    id: "henfocus",
    name: "Cluckodoro",
    status: "live",
    model: "egg",
    color: "#f3ebde",
    thumb: "apps/henfocus.png",
    tagline: "Collect eggs as your focus timer runs.",
    desc: "A focus clock with a hen on your table. Every ten minutes of focus, she lays you an egg.",
    links: { appStore: "https://apps.apple.com/app/id6833814588", support: "support.html", privacy: "privacy-henfocus.html" },
    platform: "iPhone & iPad",
    shots: ["apps/henfocus/1.jpg?v=1.4", "apps/henfocus/2.jpg?v=1.4", "apps/henfocus/3.jpg?v=1.4", "apps/henfocus/4.jpg?v=1.4", "apps/henfocus/5.jpg?v=1.4", "apps/henfocus/6.jpg?v=1.4"],
    detail: {
      intro: "A hen lives on your table. Focus, and she lays you an egg every ten minutes, and a golden one on the hour.",
      sections: [
        { title: "Focus", body: "Tap to start an hour. Tap the little clock to pause, and the hen falls asleep." },
        { title: "Eggs", body: "An egg every ten minutes, a golden one on the hour, and on into the next hour." },
        { title: "Cluckodoro+", body: "One purchase, once: a felt nest where her eggs hatch into chicks, a rooster, a perch, a water bowl and a wider table." },
        { title: "The egg tray", body: "Every egg you collect goes into a calendar, one day at a time, and onto a widget on your home screen." },
        { title: "Nothing else", body: "No sign-up, no ads, no subscriptions, no tracking. Your eggs are backed up only to your own iCloud." }
      ]
    }
  },

  {
    id: "trudice",
    name: "Roll & Brag",
    status: "live",
    model: "dice",
    color: "#f4f2ee",
    thumb: "apps/trudice.png",
    tagline: "Roll dice and keep score on game night.",
    wall: { image: "apps/trudice.png" },      /* 임시: 아이콘. 미리보기 사진·영상이 생기면 바꾸기 */
    desc: "Dice, a shelf for your board games, and a record of who won. Hold, shake, let go.",
    links: { appStore: "https://apps.apple.com/app/id6833498409", support: "support.html", privacy: "privacy.html" },
    platform: "iPhone & iPad",
    shots: ["apps/trudice/1.jpg?v=1.3", "apps/trudice/2.jpg?v=1.3", "apps/trudice/3.jpg?v=1.3", "apps/trudice/4.jpg?v=1.3", "apps/trudice/5.jpg?v=1.3"],
    detail: {
      intro: "Roll the dice. Write down who won. Bring it up until the next game night.",
      sections: [
        { title: "Roll", body: "Hold, shake, let go. Flick to throw them that way. Spread two fingers for another die, pinch for one less." },
        { title: "The shelf", body: "Snap your board game boxes and line them up. Keep player count, play time and your house rules inside each box." },
        { title: "The records", body: "A few taps when a game ends. Full ranking, winner only, loser only, or scores. See who wins the most, by game, person or group." },
        { title: "Faces", body: "Pick a face for everyone, or make one that looks like you from a selfie. The selfie itself is never saved." },
        { title: "Stays on your phone", body: "No sign-up. Your records and photos stay on your device unless you share or export them." }
      ]
    }
  },

  {
    id: "scrapit",
    name: "Scrapit",
    status: "soon",
    model: "case", icon: "note",
    color: "#ffd84d",
    thumb: "apps/scrapit.png",
    tagline: "Pin paper notes, photos, and lists to a wall.",
    desc: "Paper notes on a wall. Done with one? Crumple it and throw it off the edge.",
    links: { support: "support.html", privacy: "privacy-scrapit.html" },
    platform: "iPhone & iPad",
    shots: ["apps/scrapit/1.jpg", "apps/scrapit/2.jpg", "apps/scrapit/3.jpg", "apps/scrapit/4.jpg", "apps/scrapit/5.jpg", "apps/scrapit/6.jpg"],
    detail: {
      intro: "Your notes hang on a wall like real paper. Tap one to lift it, tap again to write. When it's done, press and hold: it crumples into a ball you can fling off the screen.",
      sections: [
        { title: "Crumple to delete", body: "Press and hold and the paper folds into a ball, with a crinkle you can feel. Throw it off the edge and it's gone." },
        { title: "Five kinds of paper", body: "Notes, checklists, voice notes that write themselves, photos as polaroids, and D-day countdowns." },
        { title: "A wall that fits", body: "Notes find their own spot and the wall zooms to show them all. Six walls to choose from, one per page." },
        { title: "One page free", body: "Plus, bought once, adds five more pages." },
        { title: "Nothing else", body: "No sign-up, no ads, no tracking. Voice is turned into text on your iPhone and never saved." }
      ]
    }
  },

  {
    "id": "fridge",
    "name": "Fridge - What’s for Dinner?",
    "status": "soon",
    "model": "case",
    "icon": "bang",
    "color": "#246357",
    "thumb": "apps/fridge.png",
    "tagline": "Track groceries, dates & lists",
    "desc": "Check the fridge before you shop. See what’s left, what to use first and what to pick up on the way home.",
    "links": {
      "support": "support.html",
      "privacy": "privacy-fridge.html"
    },
    "platform": "iPhone",
    "shots": [
      "apps/fridge/1.jpg",
      "apps/fridge/2.jpg",
      "apps/fridge/3.jpg",
      "apps/fridge/4.jpg"
    ],
    "detail": {
      "intro": "Check the fridge before you shop. See what’s left, what to use first and what to pick up on the way home.",
      "sections": [
        {
          "title": "Look inside",
          "body": "Open the fridge or freezer to see your groceries on the shelves. Check upcoming dates and update the amount left with a tap."
        },
        {
          "title": "Shopping notes",
          "body": "Write down what you need. Tap the circle on each note as you shop, then move checked items into your kitchen together."
        },
        {
          "title": "Add by voice or photo",
          "body": "Say “Add two cartons of milk and three apples” or review items read from a receipt. You can always type instead."
        },
        {
          "title": "Beyond the fridge",
          "body": "Keep pantry food in the upper cupboard and household supplies in the lower one. Track when to replace everyday essentials."
        },
        {
          "title": "On your device",
          "body": "No account or ads. Your inventory and shopping list stay on your device. Export a backup to a file and restore it when needed."
        }
      ]
    }
  },

  /* ---- 아래는 예시 자리 (placeholder) ---- */
  ph("tiny-diary", "Tiny Diary", "#ffb347", "lines", "One line a day."),
  ph("sleep-robo", "Sleep Robo", "#9b8cff", "moon", "Wind down with a robot."),
  ph("color-pick", "Color Pick", "#ff6f91", "drop", "Collect colors from the street."),
  ph("hum-note", "Hum Note", "#38d39f", "note", "Hum it before you forget."),
  ph("bloop", "Bloop", "#4fd1e8", "o", "Pop bubbles. That's it."),
  ph("walk-log", "Walk Log", "#a3e048", "dots", "Every walk, one dot."),
  ph("snap-count", "Snap Count", "#ff8a5c", "plus", "Count anything with a tap."),
  ph("qwiz", "Qwiz", "#f7d046", "q", "Tiny quizzes with friends."),
  ph("moodboard", "Moodboard", "#e879f9", "heart", "Pin today's mood."),
  ph("timer-pal", "Timer Pal", "#60a5fa", "clock", "A timer that cheers you on.")
];

function ph(id, name, color, icon, tagline) {
  return {
    id: id, placeholder: true, status: "idea", model: "case", color: color, icon: icon,
    name: name, tagline: tagline,
    desc: "Still inside its box. Opening soon.",
    links: {}
  };
}

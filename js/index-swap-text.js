
const el = document.getElementById("homeGreeting");

const lines = [
  "You were born without asking, and one day you will disappear without being asked.",
  "The universe has existed for billions of years without knowing your name.",
  "One day, everything you remember will belong to a world that no longer exists.",
  "You spend your life becoming someone, only to eventually become a memory.",
  "Perhaps the most frightening thing about time is that it never notices you are running out.",
  "You will never experience the world as anyone but yourself, and you will never know what that truly means.",
  "Every person you pass is living a life as complicated and fragile as your own.",
  "The world will continue tomorrow, whether you are here to see it or not.",
  "You are made of matter that will eventually forget it was ever you.",
  "Most of human history happened before you existed, and most of it will happen after you are gone.",
  "You cannot return to a moment, only remember the person you were inside it.",
  "The people who know you best will one day have to remember you in the past tense.",
  "You are watching your life become something you can only look back on.",
  "There is no way to experience your own absence.",
  "Every second that passes is a second you will never be able to revisit.",
  "You may spend your entire life searching for an answer to a question that has no answer.",
  "The universe owes you neither an explanation nor an ending that makes sense.",
  "You are temporary, even in the places that feel permanent.",
  "Somewhere, your childhood is still happening in the memories of people who knew you then.",
  "You cannot know how many ordinary moments will eventually become the ones you miss most.",
  "Your memories are the only place where some people still exist.",
  "One day, your name will mean nothing to someone who finds it.",
  "You can understand that you are alive and still have no idea what being alive means.",
  "Consciousness is a strange accident that somehow learned to fear its own ending.",
  "You are a stranger to the person you were ten years ago.",
  "The future you worry about will eventually become a past you cannot change.",
  "There are entire worlds of experience inside people you will never meet.",
  "You will never see your own face the way everyone else sees it.",
  "Perhaps the loneliest part of existence is knowing that nobody can enter your mind.",
  "You can be surrounded by people and remain completely unknowable.",
  "The clock does not slow down because you are afraid.",
  "You are spending the only life you know you have, one ordinary day at a time.",
  "There is no archive of all the things you almost said.",
  "The world does not pause while you try to understand it.",
  "You will never know how many lives you briefly changed without noticing.",
  "Even your strongest memories are slowly changing every time you recall them.",
  "You cannot save a moment by understanding how precious it is.",
  "The person you are trying to become is also running out of time.",
  "You may never discover what your life would have been like under different circumstances.",
  "Every choice creates a life you will never get to live.",
  "You are not outside the universe observing it. You are part of the thing you are trying to understand.",
  "The stars do not know they are beautiful, and perhaps neither do we.",
  "There may be no hidden meaning waiting beneath the surface of existence.",
  "You can spend decades building a life that time will eventually dismantle.",
  "The world contains more suffering than any one person could ever comprehend.",
  "Some questions become part of you because they never receive an answer.",
  "You will outlive some of your dreams and forget others entirely.",
  "There is no guarantee that the people you love will understand how much they meant to you.",
  "You cannot explain the feeling of being alive to someone who has never been you.",
  "One day, the things that currently feel urgent will be impossible to remember.",
  "You are both the observer of your life and the thing that is disappearing.",
  "Your entire universe is filtered through a mind you cannot step outside of.",
  "The past is gone, the future is imagined, and the present is already leaving.",
  "You may never know whether the most important moment of your life has already happened.",
  "Every generation thinks it is living at the centre of history.",
  "The universe was not waiting for you to arrive.",
  "There is no way to rehearse being alive.",
  "You cannot negotiate with the fact that everything changes.",
  "Somewhere, someone is remembering a version of you that no longer exists.",
  "You will never finish becoming yourself.",
  "The silence of the universe is not necessarily an answer.",
  "You can know exactly how life works and still not know why you are here.",
  "Nothing about being human guarantees that being human will make sense.",
  "Your life is happening once, and there is no second attempt.",
  "Even the people who shaped your world are temporary.",
  "The future is full of people who will never know you existed.",
  "You cannot hold on to a person without also accepting that they can change.",
  "Some goodbyes happen so quietly that you only recognise them years later.",
  "You are surrounded by endings that do not announce themselves.",
  "The world will eventually replace every familiar thing you take for granted.",
  "You can be remembered incorrectly and never get the chance to correct anyone.",
  "Your existence is certain to you and almost entirely invisible to the universe.",
  "There are things you will never understand because you will not live long enough.",
  "You cannot know which version of yourself other people carry in their memories.",
  "Every photograph is proof that a moment has already escaped you.",
  "You are not promised a meaningful story, only a sequence of moments.",
  "The universe does not distinguish between a forgotten life and a celebrated one.",
  "You may be searching for purpose in a world that never promised to provide one.",
  "Even the longest human life is brief on a cosmic scale.",
  "You cannot experience all the lives you could have lived.",
  "The people you have not met will remain strangers in every possible future.",
  "There is no way to know how much of yourself you have already lost.",
  "You are constantly saying goodbye to versions of the world without noticing.",
  "The end of a moment is invisible until it becomes a memory.",
  "You can spend your whole life waiting for the feeling that you have finally arrived.",
  "The universe contains no record of how important your ordinary Tuesday felt.",
  "You are made of stories that even you cannot remember completely.",
  "Somewhere in the future, today will be an old memory or nothing at all.",
  "You cannot know whether the person you miss remembers you in the same way.",
  "Time turns every certainty into something that once seemed certain.",
  "You are a brief arrangement of matter asking questions about eternity.",
  "The world was old before you arrived and will remain old after you leave.",
  "You will never know the full consequences of having existed.",
  "Perhaps the strangest part of life is that it keeps happening while you are trying to understand it.",
  "There is no final version of you waiting at the end of the journey.",
  "You can spend your life looking for somewhere to belong while the world keeps changing.",
  "One day, even the things you cannot imagine living without will belong to the past.",
  "You are here for a moment, aware of it, and unable to make it stay.",
];

let lineIdx = 0;
let charIdx = 0;
let deleting = false;

function tick() {
  const current = lines[lineIdx];

  if (!deleting) {
    charIdx++;
    el.textContent = current.slice(0, charIdx);

    if (charIdx === current.length) {
      deleting = true;
      setTimeout(tick, 7000);
      return;
    }

    setTimeout(tick, 45);
  } else {
    charIdx--;
    el.textContent = current.slice(0, charIdx);

    if (charIdx === 0) {
      deleting = false;
      lineIdx = (lineIdx + 1) % lines.length;
      setTimeout(tick, 800);
      return;
    }

    setTimeout(tick, 20);
  }
}

if (el) {
  tick();
}

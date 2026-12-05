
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

lines.push(
  "You are the universe briefly becoming aware of itself, and then forgetting.",
  "The people who once knew your childhood secrets will eventually become strangers or memories.",
  "You cannot prove that anyone experiences reality the way you do.",
  "Every person you love is living a life you can only partially witness.",
  "Your entire existence depends on conditions you never chose.",
  "There are moments happening right now that will become the last time you ever do something.",
  "You will never know which ordinary conversation was your final conversation with someone.",
  "The world has no obligation to make your suffering understandable.",
  "You can lose years of your life without noticing the exact moment they disappeared.",
  "Somewhere, an entire civilisation once believed its future was certain.",
  "You are surrounded by evidence that nothing stays, yet you keep expecting things to remain.",
  "The universe is under no obligation to remember that you were here.",
  "You cannot experience the absence of the things you never got to know.",
  "Your oldest memories are already incomplete reconstructions of something that happened.",
  "There will be a final time you hear every familiar voice.",
  "You are not watching time pass. You are being carried away by it.",
  "A thousand possible versions of your life disappeared every time you made a choice.",
  "You may never know how close you came to living an entirely different life.",
  "Even your regrets will eventually become memories you struggle to recall.",
  "The world does not become less beautiful because it is temporary.",
  "You cannot ask the past why it happened the way it did.",
  "There are people who remember you, but none of them possess the complete version of you.",
  "Your body is changing even while you are reading this.",
  "You have already forgotten more of your life than you can remember.",
  "One day, the places you call familiar will continue existing without recognising you.",
  "You cannot return to the moment before you understood that everything ends.",
  "The universe contains distances that make human history look like a passing thought.",
  "You will never know how many important things happened outside your awareness.",
  "Even your strongest convictions may someday feel like beliefs held by a stranger.",
  "You are not guaranteed to understand your own story before it ends.",
  "There is no way to experience the passage of time from outside it.",
  "Every living thing is participating in an ending it cannot fully comprehend.",
  "You cannot preserve a person by remembering them accurately.",
  "The future will contain ordinary days that nobody knows are historically important.",
  "You are older than you have ever been and younger than you will ever be again.",
  "Somewhere, your absence is already being imagined by someone who loves you.",
  "You will never see the world without the limitations of your own mind.",
  "The things you take for granted are temporary arrangements of an unpredictable world.",
  "Your life is the only one you can experience directly, yet even that remains partly mysterious.",
  "You cannot tell whether a memory is accurate simply because it feels real.",
  "The universe was not created with an explanation attached.",
  "You will never know how many people passed through your life without leaving a trace.",
  "There are entire histories buried beneath the places where people now live ordinary lives.",
  "You are living through the disappearance of a world that will never exist in exactly this form again.",
  "The future does not remember the promises you made to it.",
  "You cannot make time understand that you were not finished.",
  "Every person you meet has an interior world you will never completely enter.",
  "You may be remembered for something you never considered important.",
  "The universe has no visible boundary separating the meaningful from the meaningless.",
  "One day, the last person who remembers a particular moment will be gone.",
  "You cannot know whether your happiest memory was someone else's ordinary afternoon.",
  "The world keeps producing beginnings while quietly collecting endings.",
  "You are not the author of every circumstance that made you who you are.",
  "There is no universal audience waiting to understand your life.",
  "You can spend years trying to become someone your younger self would barely recognise.",
  "The silence between two people can contain everything they were unable to say.",
  "Your existence is a coincidence from the perspective of almost everything that exists.",
  "You will never know the full shape of the world you leave behind.",
  "Somewhere, the last familiar sound of a place has already been heard.",
  "You cannot stop a memory from changing as you grow older.",
  "The people who made your world feel permanent were never permanent themselves.",
  "You are experiencing a present that will soon become unreachable.",
  "There is no guarantee that understanding something will make it easier to accept.",
  "The world is full of people who are carrying invisible histories.",
  "You may never find out what someone really meant when they said goodbye.",
  "The end of an era rarely feels like the end while you are living through it.",
  "You cannot know whether the life you envy is hiding a suffering you would never see.",
  "Every human certainty exists inside a mind that can misunderstand the world.",
  "The universe does not become smaller when you stop looking at it.",
  "Your memories of people are not the people themselves.",
  "You will eventually become part of someone else's distant past.",
  "The things that feel permanent are often just things that have not changed yet.",
  "You cannot know how many more times you will visit a place before it becomes inaccessible to you.",
  "There are no guarantees that the people who understand you will always be there.",
  "You are living inside a story whose final page is unavailable to you.",
  "Even the most extraordinary life contains countless forgotten ordinary moments.",
  "The past cannot be corrected, only interpreted by whoever remains.",
  "You will never know the world that would have existed if one small event had happened differently.",
  "There are no instructions for being conscious inside a universe this large.",
  "You cannot remember the moment you first became aware of being yourself.",
  "One day, the technologies you consider permanent will look like archaeological curiosities.",
  "Your understanding of reality is a tiny window facing an immeasurable unknown.",
  "You may never discover whether the things that gave your life meaning were true or merely necessary.",
  "Every goodbye leaves behind a future that will never happen.",
  "You cannot experience every possible version of happiness.",
  "The world has existed through countless endings without ever calling them endings.",
  "Your absence will be experienced differently by every person who remembers you.",
  "You are made of temporary things trying to understand permanent questions.",
  "There is no guarantee that the questions keeping you awake have answers.",
  "Even the universe's most enduring structures are not necessarily eternal.",
  "You cannot step outside your own existence to inspect it objectively.",
  "A moment can be ordinary while it is happening and irreplaceable once it is gone.",
  "The people of the future will have their own worries and will never know yours.",
  "You are slowly becoming the person who will remember being you.",
  "No amount of understanding can make a lost moment happen again.",
  "Perhaps the most unsettling thing about existence is how normal it feels while being incomprehensible.",
  "You are here, briefly, asking questions that may outlast every answer you could give."
);


// Shuffle the quotes whenever the page loads
for (let i = lines.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [lines[i], lines[j]] = [lines[j], lines[i]];
}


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
      setTimeout(tick, 8000);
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

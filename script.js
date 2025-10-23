const display = document.getElementById('display');
const keys = Array.from(document.querySelectorAll('.key'));
const headerName = document.getElementById('header-name');
const headerSubj = document.getElementById('header-subj');

// mapping per requirements
const phrases = {
  '1': 'Being On Time',
  '2': 'Making An Effort',
  '3': 'Being High Energy',
  '4': 'Having A Positive Attitude',
  '5': 'Being Passionate',
  '6': 'Using Good Body Language',
  '7': 'Being Coachable',
  '8': 'Doing A Little Extra',
  '9': 'Being Prepared',
  '0': 'Having A Strong Work Ethic'
};

keys.forEach(k=>{
  k.addEventListener('click', ()=>{
    const t = k.textContent.trim();
    if(t === 'NAME'){
      const name = prompt('Enter full name (will display UPPERCASE):', 'Juan Dela Cruz');
      if(name !== null){
        const upper = name.toUpperCase();
        display.textContent = upper;
        headerName.textContent = upper;
      }
      return;
    }
    if(t === 'SUBJ'){
      const subj = prompt('Enter subject code (will display UPPERCASE):', 'C-PCIT9');
      if(subj !== null){
        const upper = subj.toUpperCase();
        display.textContent = upper;
        headerSubj.textContent = upper;
      }
      return;
    }

    // digit: show mapped phrase
    if(phrases[t]){
      display.textContent = phrases[t];
    } else {
      // fallback: append digit
      display.textContent = (display.textContent.trim() === '' ? t : (display.textContent + t).slice(-30));
    }
  });
});

// long-press to clear display
let pressTimer = null;
display.addEventListener('mousedown', ()=>{
  pressTimer = setTimeout(()=>{ display.textContent = ''; }, 700);
});
['mouseup','mouseleave'].forEach(ev=>display.addEventListener(ev, ()=>{ clearTimeout(pressTimer); pressTimer = null;}));


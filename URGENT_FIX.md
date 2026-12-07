# URGENT FIX - Lab Bot & Simulation Issues

## Issue 1: Lab Bot Messages Not Formatting Properly
**Problem:** Text with `\n` newlines not displaying on separate lines
**Fix:** Added `whiteSpace: 'pre-wrap'` to `.labbot-msg__bubble`

## Issue 2: Need to Know What Simulation Problems You're Seeing

Please tell me **SPECIFICALLY** what's wrong with the simulations:

### Common Issues to Check:

1. **Canvas not rendering?**
   - Is the simulation canvas blank/black?
   - Do you see anything drawn?

2. **Controls not working?**
   - When you move sliders, does nothing happen?
   - Do toggles/buttons not respond?

3. **Play button not working?**
   - Does clicking Play/Pause do nothing?
   - Does time not advance?

4. **Preset buttons not working?**
   - Do preset cards not load settings?
   - No feedback when clicking?

5. **Values not updating?**
   - Do the readout numbers stay frozen?
   - No live updates as you change controls?

6. **Browser console errors?**
   - Open DevTools (F12 or Cmd+Option+I)
   - Check the Console tab
   - Take a screenshot of any red errors

## Quick Test Steps:

1. **Open any topic** (e.g., Ohm's Law, Newton's Second Law)
2. **Try moving a slider** - Does the simulation respond?
3. **Click Play button** - Does time start advancing?
4. **Click a Preset card** - Does it load and show feedback?
5. **Type in Lab Bot and hit Send** - Does it respond with formatted text?

## What I Just Fixed:

✅ Lab Bot message formatting - newlines will now display properly
✅ TypeScript compilation - checking now...

## What I Need From You:

Please describe:
1. Which specific simulation you're testing
2. What button/control you're clicking
3. What you expect to happen
4. What actually happens (or doesn't happen)
5. Any error messages you see

Without specific details, I'm fixing blind!

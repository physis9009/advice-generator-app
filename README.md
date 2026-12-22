# Frontend Mentor - Advice generator app solution

This is a solution to the [Advice generator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/advice-generator-app-QdUG-13db).

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Generate a new piece of advice by clicking the dice icon

### Links

- Live Site URL: https://physis9009.github.io/advice-generator-app/

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow
- Vanilla JavaScript
- Fetch API

### What I learned

- Using `clamp()` to dynamically adjust padding based on viewport width for responsive design.
- Using `position: absolute` with `left: 50%` and `transform: translate(-50%, 50%)` to center the dice button on the bottom edge of the card.
- Using `box-shadow` with a transparent base color and a transition to create a glow effect on hover.

```css
body {
  /* 随视窗宽度变化动态调整padding, 实现响应式设计 */
  padding: clamp(8rem, 6rem + 2vw, 9.5rem) clamp(1rem, 0.5rem + 1.5vw, 2rem) 0;
}

.dice {
  /* 使得dice贴合下边沿正中位置 */
  position: absolute;
  bottom: 0;
  left: 50%;
  /* 使用translate实现位置平移 */
  transform: translate(-50%, 50%);
  box-shadow: 0 0 0 transparent;
  transition: box-shadow 0.3s ease, transform 0.2s ease;
}

.dice:hover {
  box-shadow: 0 0 2rem var(--green-300);
  transform: translate(-50%, 50%) scale(1.05);
}
```

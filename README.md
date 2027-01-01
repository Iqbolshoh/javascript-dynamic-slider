# 🖼️ JavaScript Dynamic Slider

A small, responsive image slider written in plain **HTML, CSS and JavaScript**. It slides between images on its own every 4 seconds, and you can also move it with the arrow buttons, the dots, the keyboard or a swipe. No libraries, no build step.

## 📑 Table of Contents

- [Features](#-features)
- [Screenshots](#-screenshots)
- [How It Works](#%EF%B8%8F-how-it-works)
- [Getting Started](#-getting-started)
- [Customization](#-customization)
- [Project Structure](#-project-structure)
- [Technologies](#-technologies)
- [License](#-license)
- [Connect with Me](#-connect-with-me)

## ✨ Features

- 🔄 **Autoplay**: the next slide comes in every 4 seconds, and the last slide wraps around to the first.
- ⏪⏩ **Arrow buttons**: previous and next, each slides in from the matching side.
- ⚪ **Dots**: one per image, built by the script, so adding an `<img>` adds a dot. The current dot is white and slightly larger.
- ⌨️ **Keyboard**: the left and right arrow keys change slides.
- 👆 **Swipe**: swipe left or right on a touch screen (40 px or more).
- ⏱️ **Timer restart**: any manual change restarts the 4 second countdown, so the slider never jumps right after you click.
- 🎞️ **Slide + fade**: the old image moves out and fades while the new one moves in, in 0.5 s.
- 📱 **Responsive**: a 16:9 frame at 80% of the page width (90% below 700 px); images fill it with `object-fit: cover`, and the buttons and dots get smaller on narrow screens.
- ♿ **Accessible controls**: the arrows and dots are real `<button>` elements with `aria-label`s, the current dot has `aria-current`, and every image has alt text.

## 📸 Screenshots

All screenshots were taken in headless Chrome from this repository's `index.html`.

### 🖥️ Desktop (1280 px)

| Slide 1 | Slide 2 |
| :---: | :---: |
| ![Desktop, slide 1](./screenshots/desktop-slide-1.webp) | ![Desktop, slide 2](./screenshots/desktop-slide-2.webp) |
| **Slide 3** | **Mid-transition (slide 3 → slide 1)** |
| ![Desktop, slide 3](./screenshots/desktop-slide-3.webp) | ![Desktop, slide transition](./screenshots/desktop-transition.webp) |

### 📱 Mobile (390 px)

| Slide 1 | Slide 2 | Slide 3 |
| :---: | :---: | :---: |
| <img src="./screenshots/mobile-slide-1.webp" alt="Mobile, slide 1" width="260"> | <img src="./screenshots/mobile-slide-2.webp" alt="Mobile, slide 2" width="260"> | <img src="./screenshots/mobile-slide-3.webp" alt="Mobile, slide 3" width="260"> |

## ⚙️ How It Works

All images sit on top of each other inside `.slider`. Only the one with the `active` class is visible.

1. 📍 `changeSlide(n, direction)` in `src/js/script.js` wraps `n` into range. If it is already the current slide, nothing happens.
2. ➡️ The incoming image is placed just outside the frame (right side for `direction = 1`, left side for `-1`) with transitions turned off, then gets `active` and slides to the centre.
3. ⬅️ The outgoing image loses `active` and slides out to the opposite side while it fades.
4. ⚪ The matching dot gets `active` and `aria-current`.
5. ⏱️ `startTimer()` (re)starts the autoplay interval after every manual change.

## 🚀 Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Iqbolshoh/javascript-dynamic-slider.git
cd javascript-dynamic-slider
```

### 2️⃣ Open it

Open `index.html` in any modern browser. If you prefer a local server:

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## 🎨 Customization

| What | Where |
| --- | --- |
| 🖼️ Images | Add, remove or replace the `<img>` tags inside `.slider` in `index.html`. Dots follow automatically. Keep the first one `class="active"`. |
| ⏱️ Autoplay delay | `const interval = 4000;` in `src/js/script.js` (milliseconds). |
| 🎞️ Animation speed | `transition: opacity 0.5s ..., transform 0.5s ...` on `.slider img` in `src/css/styles.css`. |
| 📐 Frame size | `width` and `aspect-ratio` on `.container` and `.slider`. |
| 🎨 Buttons and dots | `.nav-button` and `.line` in `src/css/styles.css`. |

## 🗂 Project Structure

```
javascript-dynamic-slider/
├── index.html          # Slider markup: images, dots container, arrow buttons
├── favicon.ico
├── src/
│   ├── css/styles.css  # Layout, slide/fade transition, responsive sizes
│   ├── js/script.js    # Slide logic, dots, autoplay, keyboard and swipe
│   └── images/         # img-1.jpg, img-2.jpg, img-3.jpg
├── screenshots/        # README screenshots (WebP)
├── LICENSE
└── README.md
```

## 🛠 Technologies

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 📜 License

This project is released under the [MIT License](./LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and talking about tech, business and creative ideas. You can reach me on any of these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>

:root {
  --pink: #e8a9b8;
  --pink-light: #f7cbd5;
  --pink-dark: #b95f78;
  --paper: #fff8fa;
  --text: #68424d;
  --shadow: rgba(160, 75, 100, 0.3);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;

  background: radial-gradient(
    circle,
    #fff0f4 0%,
    #f4c4cf 50%,
    #db91a6 100%
  );

  font-family: "Playfair Display", serif;
}

/* Hoa văn bốn góc */

.decorations {
  position: fixed;
  inset: 0;
  pointer-events: none;
}

.corner {
  position: absolute;
  font-size: 42px;
  color: var(--pink-dark);
  opacity: 0.55;
  animation: float 4s ease-in-out infinite;
}

.top-left {
  top: 45px;
  left: 50px;
}

.top-right {
  top: 45px;
  right: 50px;
  animation-delay: 1s;
}

.bottom-left {
  bottom: 45px;
  left: 50px;
  animation-delay: 2s;
}

.bottom-right {
  right: 50px;
  bottom: 45px;
  animation-delay: 3s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0) rotate(-5deg);
  }

  50% {
    transform: translateY(12px) rotate(5deg);
  }
}

/* Phong bì */

.container {
  position: relative;
  perspective: 1000px;
}

.envelope-wrapper {
  position: relative;
  width: 550px;
  height: 350px;

  cursor: pointer;
  border: 2px solid rgba(185, 95, 120, 0.35);
  border-radius: 8px;
  background: var(--pink);
  box-shadow: 0 20px 40px var(--shadow);

  transition: transform 0.6s;
}

.envelope-wrapper:hover:not(.open) {
  transform: translateY(-10px);
}

.envelope-wrapper.open {
  transform: translateY(130px) scale(0.9);
  cursor: default;
}

.envelope {
  position: relative;
  width: 100%;
  height: 100%;
}

/* Nắp phong bì */

.flap {
  position: absolute;
  inset: 0;

  background: var(--pink-light);
  clip-path: polygon(0 0, 50% 50%, 100% 0);

  transform-origin: center top;
  transition: transform 0.5s;
  z-index: 4;
}

.envelope-wrapper.open .flap {
  transform: rotateX(180deg);
  z-index: 1;
}

/* Mặt trước */

.envelope-front {
  position: absolute;
  inset: 0;
  z-index: 3;

  padding: 40px;
  border-radius: 8px;
  background: var(--pink);
}

.labels {
  position: absolute;
  bottom: 40px;
  left: 40px;
  color: #fff8fa;
}

.label-tag {
  display: block;
  font-size: 13px;
  letter-spacing: 3px;
  text-transform: uppercase;
  opacity: 0.9;
}

.name {
  display: block;
  margin-top: 5px;
  font-size: 30px;
  font-weight: 500;
}

.wax-seal {
  position: absolute;
  right: 40px;
  bottom: 30px;

  width: 52px;
  height: 52px;

  display: flex;
  justify-content: center;
  align-items: center;

  border-radius: 50%;
  background: radial-gradient(
    circle,
    #d87991 0%,
    #a94361 100%
  );

  color: #ffe9ee;
  font-size: 14px;
  font-weight: bold;
  box-shadow: 2px 3px 7px rgba(100, 40, 55, 0.35);
}

/* Lá thư */

.letter {
  position: absolute;
  left: 5%;
  bottom: 5%;
  width: 90%;
  height: 90%;

  padding: 30px 40px;
  overflow: hidden;

  color: var(--text);
  background: var(--paper);
  box-shadow: 0 -5px 15px rgba(150, 70, 90, 0.15);
  z-index: 2;
}

.letter-content {
  line-height: 1.6;
}

.letter h1 {
  margin-bottom: 20px;
  padding-bottom: 10px;

  font-size: 25px;
  color: var(--pink-dark);
  border-bottom: 1px solid rgba(185, 95, 120, 0.2);
}

.letter-text {
  font-size: 16px;
}

.letter-text p {
  margin-bottom: 15px;
}

.letter-text ul {
  margin: 15px 0 0 20px;
}

.letter-footer {
  margin-top: 30px;
  text-align: right;
}

.signature {
  color: var(--pink-dark);
  font-family: "Dancing Script", cursive;
  font-size: 32px;
}

/* Hiệu ứng mở thư */

.envelope-wrapper.open .letter {
  animation: extractLetter 1.8s ease forwards;
}

@keyframes extractLetter {
  0% {
    transform: translateY(0);
    height: 90%;
  }

  45% {
    transform: translateY(-370px);
    height: 90%;
  }

  50% {
    transform: translateY(-370px);
    z-index: 6;
  }

  100% {
    transform: translateY(-20px);
    height: 580px;
    z-index: 6;
    border-radius: 80px / 20px;
    box-shadow: 0 40px 50px rgba(150, 70, 90, 0.35);
  }
}

/* Dòng hướng dẫn */

.hint {
  position: absolute;
  bottom: -60px;
  left: 50%;
  transform: translateX(-50%);

  color: var(--pink-dark);
  font-size: 14px;
  letter-spacing: 2px;
  text-transform: uppercase;
  white-space: nowrap;

  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 0.4;
  }

  50% {
    opacity: 0.9;
  }
}

/* Điện thoại */

@media (max-width: 600px) {
  .envelope-wrapper {
    width: 340px;
    height: 230px;
  }

  .envelope-front {
    padding: 25px;
  }

  .labels {
    bottom: 25px;
    left: 25px;
  }

  .name {
    font-size: 21px;
  }

  .wax-seal {
    right: 25px;
    bottom: 15px;
    width: 42px;
    height: 42px;
  }

  .letter {
    padding: 25px 20px;
    overflow-y: auto;
  }

  .letter h1 {
    font-size: 20px;
  }

  .letter-text {
    font-size: 14px;
  }

  .corner {
    font-size: 30px;
  }

  .top-left {
    top: 20px;
    left: 20px;
  }

  .top-right {
    top: 20px;
    right: 20px;
  }

  .bottom-left {
    bottom: 20px;
    left: 20px;
  }

  .bottom-right {
    right: 20px;
    bottom: 20px;
  }

  @keyframes extractLetter {
    0% {
      transform: translateY(0);
      height: 90%;
    }

    45% {
      transform: translateY(-240px);
    }

    100% {
      transform: translateY(-10px);
      height: 560px;
      border-radius: 60px / 15px;
    }
  }
}

import { useEffect, useRef } from "react";

function Cursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursorEl = cursorRef.current;
    if (!cursorEl) return;

    let mouse = { x: 0, y: 0 };
    let cursor = { x: 0, y: 0 };
    let lastMouse = { x: 0, y: 0 };
    let angle = 0;
    let targetAngle = 0;
    const speed = 0.15;

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener("mousemove", onMouseMove);

    const animate = () => {
      // movement
      const dx = mouse.x - cursor.x;
      const dy = mouse.y - cursor.y;
      cursor.x += dx * speed;
      cursor.y += dy * speed;

      // rotation
      const moveX = mouse.x - lastMouse.x;
      const moveY = mouse.y - lastMouse.y;

      if (Math.abs(moveX) > 0.1 || Math.abs(moveY) > 0.1) {
        targetAngle = Math.atan2(moveY, moveX) * (180 / Math.PI);
      }

      let diff = targetAngle - angle;
      while (diff < -180) diff += 360;
      while (diff > 180) diff -= 360;
      angle += diff * 0.2;

      const x = cursor.x - 15;
      const y = cursor.y - 15;

      cursorEl.style.transform =
        `translate3d(${x}px, ${y}px, 0) rotate(${angle + 90}deg)`;

      lastMouse.x = mouse.x;
      lastMouse.y = mouse.y;

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <div id="physics-cursor" ref={cursorRef}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 2L22 21L12 17L2 21L12 2Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default Cursor;

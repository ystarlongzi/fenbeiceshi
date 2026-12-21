"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { gooseIcon } from "./goose-icon";
import styles from "./index.module.css";

const panelId = "alipay-red-packet";

function canHover() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function AlipayRedPacket() {
  const pathname = usePathname();
  const panel = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [placement, setPlacement] = useState<"top" | "bottom" | "hidden">("top");

  useEffect(() => {
    const meter = document.getElementById("measure");
    const controls = document.getElementById("measure-controls");
    const popup = panel.current;
    if (!meter || !controls || !popup?.showPopover) return;

    // 手机首屏把入口放在标题旁。连同页头和浮动留出 190px，底部需要 130px。
    // 扫码时固定位置，滚动到两角都可能遮挡仪表和操作的区间时暂时收起。
    const position = () => {
      if (window.innerWidth > 760 || popup.matches(":popover-open")) return;
      if (meter.getBoundingClientRect().top >= 190) setPlacement("top");
      else if (controls.getBoundingClientRect().bottom > window.innerHeight - 130)
        setPlacement("hidden");
      else setPlacement("bottom");
    };

    const observer = new ResizeObserver(position);
    observer.observe(meter);
    observer.observe(controls);
    window.addEventListener("scroll", position, { passive: true });
    window.addEventListener("resize", position);
    popup.addEventListener("toggle", position);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", position);
      window.removeEventListener("resize", position);
      popup.removeEventListener("toggle", position);
    };
  }, [pathname]);

  return (
    <div
      className={styles.promo}
      data-placement={pathname === "/" ? placement : "bottom"}
      data-nosnippet=""
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" && canHover()) panel.current?.showPopover();
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && canHover()) panel.current?.hidePopover();
      }}
    >
      <button
        type="button"
        className={styles.toggle}
        popoverTarget={panelId}
        aria-haspopup="dialog"
        aria-label="支付宝领大额红包"
        onClick={(event) => {
          // 鼠标悬停已展开，避免紧随的点击再次切换。键盘与触屏保留原生行为。
          if (
            event.detail > 0 &&
            canHover() &&
            panel.current?.matches(":popover-open") &&
            (!("pointerType" in event.nativeEvent) || event.nativeEvent.pointerType === "mouse")
          ) {
            event.preventDefault();
          }
        }}
      >
        <span className={styles.card}>
          {gooseIcon}
          <span className={styles.action}>领大额红包</span>
        </span>
      </button>
      <div
        ref={panel}
        id={panelId}
        popover="auto"
        role="dialog"
        aria-labelledby="red-packet-title"
        className={styles.panel}
        onToggle={(event) => {
          if (event.newState === "closed") setFailed(false);
        }}
      >
        <h2 id="red-packet-title">
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1677ff"
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            <path d="M3 8V5a2 2 0 0 1 2-2h3m8 0h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3M3 12h18" />
          </svg>
          <span>
            支付宝<span className={styles.desktop}>扫一扫</span>
          </span>
          <strong>领大额红包</strong>
        </h2>
        <p className={styles.instructions}>长按保存图片，再用支付宝「扫一扫」从相册选取</p>
        {failed ? (
          <p className={styles.error} role="status">
            红包码加载失败，请关闭后重试。
          </p>
        ) : (
          <div className={styles.poster}>
            <Image
              src="/alipay-red-packet.png"
              width={1134}
              height={1640}
              loading="lazy"
              alt="支付宝大鹅红包活动邀请码"
              onError={() => setFailed(true)}
            />
          </div>
        )}
        <p className={styles.desktop}>红包金额以支付宝活动页面为准</p>
      </div>
    </div>
  );
}

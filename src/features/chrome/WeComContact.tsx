import Image from "next/image";
import "./wecom-contact.css";

export function WeComContact() {
  return (
    <aside className="wecom-contact" aria-label="企业微信">
      <button
        type="button"
        className="wecom-contact-trigger"
        popoverTarget="wecom-contact-card"
        aria-label="查看企业微信二维码"
      >
        <Image src="/brand/wecom.png" alt="" width={28} height={28} unoptimized />
      </button>

      <div
        className="wecom-contact-card"
        id="wecom-contact-card"
        popover="auto"
        role="region"
        aria-labelledby="wecom-contact-title"
      >
        <button
          type="button"
          className="wecom-contact-close"
          popoverTarget="wecom-contact-card"
          popoverTargetAction="hide"
          aria-label="收起企业微信二维码"
        >
          <span aria-hidden="true">×</span>
        </button>
        <Image src="/brand/wecom-contact.jpg" alt="WebCross 企业微信联系二维码" width={138} height={138} unoptimized loading="eager" />
        <p id="wecom-contact-title">联系我们</p>
      </div>
    </aside>
  );
}

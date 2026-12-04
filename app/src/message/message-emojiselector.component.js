import React, { useEffect, useState, useRef, lazy, Suspense } from "react";
import { http } from "/src/core";
import { useTranslation } from "react-i18next";

const EmojiPicker = lazy(() => import("emoji-picker-react"));

export default function MessageEmojiSelector(props) {
  const [showPicker, setShowPicker] = useState(false);
  const pickerRef = useRef(null);
  const { t } = useTranslation();

  const handleEmojiClick = async (emoji) => {
    setShowPicker(false);

    const response = await http.post(
      `/api/messages/${props.messageId}/reactions`,
      { reaction: emoji.emoji }
    ).catch(err => {
      console.warn("Failed to add reaction:", err);
      return null;
    });

    if (response) props.updateReactions(response);
  };

  const handleClickOutside = (event) => {
    if (pickerRef.current && !pickerRef.current.contains(event.target)) {
      setShowPicker(false);
    }
  };

  useEffect(() => {
    if (showPicker) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showPicker]);

  return (
    <div className="reaction-selector" ref={pickerRef}>
      <button
        type="button"
        className={`reaction-button reaction-add-button ${props.isChild ? "compact" : ""}`}
        onClick={() => setShowPicker(!showPicker)}
        aria-expanded={showPicker}
        aria-label={t("react")}
        title={t("react")}
      >
        ☺︎₊
      </button>

      {showPicker && (
        <div className="reaction-picker">
          <Suspense fallback={null}>
            <EmojiPicker
              onEmojiClick={handleEmojiClick}
              emojiStyle="native"
              reactionsDefaultOpen={true}
              previewConfig={{ defaultEmoji: "26aa", defaultCaption: "", showPreview: true }}
              reactions={["1f44d", "2764-fe0f", "1f923", "1f622", "1f44e", "1f621"]}
              emojiData={props.languageData}
            />
          </Suspense>
        </div>
      )}
    </div>
  );
}

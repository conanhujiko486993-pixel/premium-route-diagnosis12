"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function StartPage() {

  const router = useRouter();

  const [nickname, setNickname] =
    useState("");

  function handleStart() {

    if (!nickname.trim()) {

      alert(
        "名前（ニックネーム）を入力してください"
      );

      return;
    }

    localStorage.setItem(
      "nickname",
      nickname
    );

    sessionStorage.removeItem(
      "resultSaved"
    );

    router.push(
      "/diagnosis"
    );
  }

  return (

    <main
      className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-slate-50
      p-4
      "
    >

      <div
        className="
        bg-white
        shadow-xl
        rounded-3xl
        p-8
        w-full
        max-w-lg
        "
      >

        <h1
          className="
          text-3xl
          font-black
          text-center
          text-slate-900
          "
        >
          プレミアルート診断
        </h1>

        <p
          className="
          text-center
          text-slate-600
          mt-3
          mb-8
          "
        >
          あなたに合う企業を診断します
        </p>

        <label
          className="
          block
          mb-2
          font-medium
          text-slate-700
          "
        >
          名前（ニックネーム）
        </label>

        <input
          type="text"
          value={nickname}
          onChange={(e) =>
            setNickname(
              e.target.value
            )
          }
          placeholder="例：たろう"
          className="
            w-full
            border
            rounded-xl
            px-4
            py-3
            text-slate-900
            mb-6
          "
        />

        <button
          onClick={handleStart}
          className="
            w-full
            bg-blue-600
            hover:bg-blue-700
            text-white
            py-3
            rounded-xl
            font-semibold
          "
        >
          診断を始める
        </button>

      </div>

    </main>
  );
}

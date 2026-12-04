"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {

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
      bg-slate-50
      flex
      items-center
      justify-center
      "
    >

      <div
        className="
        max-w-4xl
        text-center
        px-6
        "
      >

        <div
          className="
          inline-block
          px-4
          py-2
          rounded-full
          bg-blue-100
          text-blue-700
          mb-6
          "
        >
          プレミアルート企業診断
        </div>

        <h1
          className="
          text-5xl
          md:text-7xl
          font-black
          text-slate-900
          leading-tight
          "
        >
          あなたに合う企業を
          見つけよう
        </h1>

        <p
          className="
          mt-6
          text-xl
          text-slate-600
          "
        >
          16タイプ診断と
          20社マッチングで
          最適な企業をレコメンド
        </p>

        <div
          className="
          mt-10
          max-w-md
          mx-auto
          "
        >

          <input
            type="text"
            placeholder="名前（ニックネーム）"
            value={nickname}
            onChange={(e) =>
              setNickname(
                e.target.value
              )
            }
            className="
              w-full
              px-4
              py-3
              rounded-xl
              border
              border-slate-300
              text-slate-900
              mb-4
            "
          />

          <button
  onClick={handleStart}
  disabled={!nickname.trim()}
  className={`
    w-full
    px-8
    py-4
    rounded-xl
    font-bold
    transition

    ${
      nickname.trim()
        ? "bg-blue-600 hover:bg-blue-700 text-white"
        : "bg-gray-300 text-gray-500 cursor-not-allowed"
    }
  `}
>
  診断を開始する
</button>

        </div>

      </div>

    </main>

  );
}

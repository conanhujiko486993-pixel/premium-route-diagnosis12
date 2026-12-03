type Props = {
  current: number;
  total: number;
};

export default function ProgressBar({
  current,
  total,
}: Props) {

  const percent =
    (current / total) * 100;

  const remainingMinutes =
    Math.ceil(
      ((total - current) * 6) / 60
    );

  return (

    <div className="text-center mb-4">

  <h1
  className="
  text-xl
  font-bold
  text-gray-900
  "
>
  あなたに合う企業を診断中
</h1>

    <div
  className="
  bg-white
  text-gray-900
  rounded-2xl
  p-5
  shadow
  mb-8
  "
>
      <div
        className="
        flex
        justify-between
        mb-2
        "
      >
        <span
  className="
  font-medium
  text-gray-900
  "
>
  価値観診断
</span>

        <span
  className="
  text-gray-700
  "
>
  質問 {current} / {total}
</span>

      </div>

      <div
        className="
        w-full
        bg-gray-200
        rounded-full
        h-3
        "
      >
        <div
          className="
          h-3
          rounded-full
          bg-gradient-to-r
          from-blue-500
          to-indigo-600
          transition-all
          duration-500
          "
          style={{
            width: `${percent}%`,
          }}
        />
      </div>

      <div
        className="
        flex
        justify-between
        mt-2
        text-sm
        text-gray-500
        "
      >

        <span>
          {Math.round(percent)}%
        </span>

        <span>
          残り約
          {remainingMinutes}
          分
        </span>

      </div>

    </div>

    </div>

  );
}
import React from "react";
import { commentsList } from "@/helpers/variebles";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";

const Reviews = () => (
  <ul
    tabIndex={0}
    aria-label="Відгуки гостей"
    className="no-scrollbar flex gap-5 overflow-x-auto snap-x snap-mandatory carousel"
  >
    {commentsList.map((item) => (
      <li
        key={item.author}
        className="flex flex-col shrink-0 snap-start w-[400px] p-8 rounded-3xl bg-gray sm:w-[82vw] sm:p-6"
      >
        <div
          role="img"
          aria-label={`Оцінка ${item.star} з 5`}
          className="flex gap-1 mb-5 text-xl text-primary"
        >
          {[1, 2, 3, 4, 5].map((n) =>
            n <= item.star ? <AiFillStar key={n} /> : <AiOutlineStar key={n} />,
          )}
        </div>
        <p className="mb-6 text-lg leading-relaxed sm:text-base">
          {item.comment}
        </p>
        <p className="mt-auto font-bold">{item.author}</p>
      </li>
    ))}
  </ul>
);

export default Reviews;

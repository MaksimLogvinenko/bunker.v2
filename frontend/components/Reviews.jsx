import React from "react";
import Carousel from "@/components/Carousel";
import Reveal from "@/components/Reveal";
import { commentsList } from "@/helpers/variebles";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";

const Reviews = () => (
  <Carousel label="Відгуки гостей">
    {commentsList.map((item, index) => (
      <Reveal
        as="li"
        key={item.author}
        effect="zoom"
        delay={Math.min(index, 3) * 90}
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
      </Reveal>
    ))}
  </Carousel>
);

export default Reviews;

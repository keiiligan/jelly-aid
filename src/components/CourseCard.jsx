function CourseCard({ title, type, duration, author, image, onOpen }) {
  return (
    <article className="relative aspect-5/3 w-full overflow-hidden rounded-[20px] border border-jelly-blue shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <img src={image} alt="" className="size-full object-cover" />

      <div className="absolute inset-x-0 bottom-0 text-white">
        <p className="ml-auto w-fit rounded-t-md bg-jelly-navy/75 px-3 py-1 text-xs font-bold lg:text-base">
          {duration}
        </p>
        <div className="bg-jelly-navy/75 px-3 py-2 lg:px-4">
          <p className="text-xs lg:text-base">{type}</p>
          <h3 className="truncate font-bold lg:text-xl">{title}</h3>
          <p className="text-right text-xs lg:text-base">By: {author}</p>
        </div>
      </div>

      <button
        type="button"
        aria-label={`Open ${title}`}
        onClick={onOpen}
        className="absolute inset-0 size-full cursor-pointer"
      />
    </article>
  );
}

export default CourseCard;

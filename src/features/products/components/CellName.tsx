type Props = {
  title: string;
  category: string;
  src?: string;
};

export const CellName = ({ title, category, src }: Props) => {
  return (
    <div className="flex gap-4.5 items-center">
      {src ? (
        <img src={src} alt="preview" className="w-12 h-12" />
      ) : (
        <div className="w-12 h-12 bg-[#C4C4C4] rounded-xl" />
      )}

      <div>
        <h6 className="font-bold text-[#222222]">{title}</h6>
        <p className="text-[#b2b3b9]">{category}</p>
      </div>
    </div>
  );
};

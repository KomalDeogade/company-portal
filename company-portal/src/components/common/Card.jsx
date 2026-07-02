function Card({ children }) {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-10 w-full max-w-md">
      {children}
    </div>
  );
}

export default Card;
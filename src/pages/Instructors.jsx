function Instructors() {
  const instructors = [
    "อาจารย์ชานนท์",
    "อาจารย์โอมาร์",
    "อาจารย์นภาพร",
    "อาจารย์เพียงสุรีย์",
    "อาจารย์สิริพร",
  ];

  return (
    <div className="container mt-5">
      <h2 className="mb-4">👨‍🏫 ผู้สอน  </h2>

      <ul className="list-group">
        {instructors.map((teacher, index) => (
          <li key={index} className="list-group-item">
            {teacher}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Instructors;
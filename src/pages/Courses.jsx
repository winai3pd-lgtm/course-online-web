function Courses() {
  const courses = [
    "การพัฒนาเว็บแอปพลิเคชัน",
    "การออกแบบส่วนติดต่อผู้ใช้",
    "เพศวิถึศึกษา",
    "ภาษาจีน",
  ];

  return (
    <div className="container mt-5">
      <h2 className="mb-4">📚 คอร์สเรียน</h2>

      <div className="row">
        {courses.map((course, index) => (
          <div key={index} className="col-md-3 mb-3">
            <div className="card shadow">
              <div className="card-body text-center">
                <h5>{course}</h5>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;
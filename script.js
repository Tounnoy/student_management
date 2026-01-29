let students = JSON.parse(localStorage.getItem('students')) || [];
let editIndex = -1;

// LOGIN
function login(){
  if(username.value === 'admin' && password.value === '123'){
    loginBox.classList.add('hidden');
    mainApp.classList.remove('hidden');
    render();
  } else {
    alert('Sai tài khoản hoặc mật khẩu');
  }
}

// XẾP LOẠI
function rank(d){
  if(d >= 8) return 'Giỏi';
  if(d >= 6.5) return 'Khá';
  if(d >= 5) return 'Trung bình';
  return 'Yếu';
}

// THÊM / SỬA
function addOrUpdate(){
  const sv = {
    ma: maSV.value,
    ten: tenSV.value,
    lop: lop.value,
    diem: parseFloat(diem.value)
  };

  if(!sv.ma || !sv.ten || !sv.lop || isNaN(sv.diem)){
    alert('Nhập đầy đủ thông tin');
    return;
  }

  if(editIndex === -1){
    students.push(sv);
  } else {
    students[editIndex] = sv;
    editIndex = -1;
  }

  clearForm();
  save();
  render();
}

// SỬA
function editStudent(i){
  const sv = students[i];
  editIndex = i;
  maSV.value = sv.ma;
  tenSV.value = sv.ten;
  lop.value = sv.lop;
  diem.value = sv.diem;
}

// XÓA
function deleteStudent(i){
  if(confirm('Xóa sinh viên này?')){
    students.splice(i,1);
    save();
    render();
  }
}

function clearForm(){
  maSV.value = '';
  tenSV.value = '';
  lop.value = '';
  diem.value = '';
}

function save(){
  localStorage.setItem('students', JSON.stringify(students));
}

// HIỂN THỊ
function render(){
  studentTable.innerHTML = '';
  let g=0,k=0,tb=0,y=0;

  const key = search.value.toLowerCase();
  const cls = filterClass.value.toLowerCase();

  students.forEach((sv,i)=>{
    if(!sv.ten.toLowerCase().includes(key)) return;
    if(!sv.lop.toLowerCase().includes(cls)) return;

    const r = rank(sv.diem);
    if(r==='Giỏi') g++;
    else if(r==='Khá') k++;
    else if(r==='Trung bình') tb++;
    else y++;

    studentTable.innerHTML += `
      <tr>
        <td>${sv.ma}</td>
        <td>${sv.ten}</td>
        <td>${sv.lop}</td>
        <td>${sv.diem}</td>
        <td>${r}</td>
        <td>
          <button onclick="editStudent(${i})">Sửa</button>
          <button onclick="deleteStudent(${i})">Xóa</button>
        </td>
      </tr>
    `;
  });

  stats.innerHTML = `
    <span>Giỏi: ${g}</span>
    <span>Khá: ${k}</span>
    <span>TB: ${tb}</span>
    <span>Yếu: ${y}</span>
  `;
}

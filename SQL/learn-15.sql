--left join 左側の情報優先
select employees.name,department.department_name
from employees
left join department
on employees.department_id = department.department_id;
--左側(employees.department_idの情報を残す)

--whereとの組み合わせ
select employees.name,department.department_name
from employees
left join department
on employees.department_id = department.department_id
where department.department_name = '営業';
--営業のみを出力する

--演習問題
--演習1
select employees.name,department.department_name
from employees
left join department
on employees.department_id = department.department_id;

--演習2
select employees.name,department.department_name
from employees
left join department
on employees.department_id = department.department_id;

--演習3
select employees.name,department.department_name
from employees
left join department
on employees.department_id = department.department_id
where department.department_name = '営業';

--演習4
select employees.name,department.department_name
from employees
left join department
on employees.department_id = department.department_id
order by employees.employee_id asc;

--演習5
select employees.name,department.department_name
from employees
left join department
on employees.department_id = department.department_id
where department.department_id is null;
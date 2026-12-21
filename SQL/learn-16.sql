--right join　右側の情報優先
select employees.name,department.department_name
from employees
right join department
on employees.department_id = department.department_id;
--対応していない場合はnullになる

--whereの組み合わせ
select employees.name,department.department_name
from employees
right join department
on employees.department_id = department.department_id
where department.department_name ='営業';

--演習問題
--演習1
select employees.name,department.department_name
from employees
right join department
on employees.department_id = department.department_id;

--演習2
select employees.name,department.department_name
from employees
right join department
on employees.department_id = department.department_id;

--演習3
select employees.name,department.department_name
from employees
right join department
on employees.department_id = department.department_id
where department.department_name ='営業';

--演習4
select employees.name,department.department_name
from employees
right join department
on employees.department_id = department.department_id
order by department.department_id asc;

--演習5
select employees.name,department.department_name
from employees
right join epartment
on employees.department_id = department.department_id
where employees.employee_id is null;
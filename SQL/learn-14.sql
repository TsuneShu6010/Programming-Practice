--inner join:内部結合
select employees.name,department.department_name --取得カラム
from employees
inner join department --結合するテーブル
on employees.department_id = department.department_id; --共通するカラム

--テーブル名が長い場合
from employees as e
inner join department as d;
--e(mployees),d(epartment)の略

--演習問題
--演習1,2
select employees.name,department.department_name
from employees
inner join department
on employees.department_id = department.department_id;
where department.department_name = '営業'

--演習3
select employees.name,department.department_name
from employees
inner join department
on employees.department_id = department.department_id;
where department.department_name in ('営業','開発');

--演習4
select employees.name,department.department_name
from employees
inner join department
on employees.department_id = department.department_id
order by employees.employees_id asc;

--演習5
select employees.name,department.department_name
from employees
inner join department
on employees.department_id = department.department_id
where department.department_name in ('営業','開発')
order by employees.employees_id desc;
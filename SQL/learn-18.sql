/*Exists:サブクエリの結果に1件以上のレコードがあるか*/
select department_name
from department 
/*departmentからnameを選択*/
where exists (
    select *
    from employees
    where employees.department_id = department.department_id
    /*employeesから.department_idが1件以上あるものを選択*/
);

/*not exists */
select department_name
from department 
/*departmentからnameを選択*/
where not exists (
    select *
    from employees
    where employees.department_id = department.department_id
    /*employeesから.department_idが0件のものを選択*/
    /*相関サブクエリ:外側が内側を参照する*/
);

/*in:値が候補に含まれているか*/
/*exists:条件に合うレコードが存在するか*/

/*演習問題*/
/*演習1*/
select department_name,department_id
from department
where exists(
    select *
    from employees
    where employees.department_id = department.department_id
);

/*演習2*/
select department_name,department_id
from department
where not exists(
    select *
    from employees
    where employees.department_id = department.department_id
);

/*演習3*/
select name,department_id
from employees
where exists(
    select *
    from department
    where department.department_id = employees.department_id
    and department_name in ('営業')
);

/*演習4*/
select department_name,department_id
from department
where exists(
    select *
    from employees
    where employees.department_id = department.department_id
    and department.department_name not in('開発')
);


/*演習5*/
select name,department_id,salary
from employees
where exists(
    select *
    from department
    where department_name in ('営業','開発')
    and department.department_id = employees.deprtment_id
)
and salary > (
    select avg(salary)
    from employees
);

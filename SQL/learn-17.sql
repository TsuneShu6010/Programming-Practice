/*サブクエリ*/
select name,salary
from employees
/*ここからサブクエリ*/
where salary > (
    select avg(salary)
    from employees
);

/*inとの組み合わせ*/
select name
from employees
where department_id IN(
    select department_id
    from department
    where department_name in ('営業','開発')
);

/*以下演習問題*/
/*演習1*/
select name,salary 
from employees
where salary >= (
    select avg(salary)
    from employees
);
/*演習2*/
select name,salary
from employees
where salary = (
    select max(salary)
    from employees
) ;

/*演習3*/
select name,department_id
from employees
where department_id in(
    select departent_id
    from department
    where department_name in ('営業')
);

/*演習4*/
select name,age
from employees
where age <(
    select avg(age)
    from employees
);

/*演習5*/
select name,salary,department_id
from employees
where department_id in(
    select department_id
    from department
    where department_name in('営業','開発')
)
and salary > (
    select avg(salary)
    from employees
);
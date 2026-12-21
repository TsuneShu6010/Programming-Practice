--演習1
select *
from employees
where department is NULL;

--演習2
select *
from employees
where department is not null;

--演習3
select *
from employees
where department is not null
and age >=30;
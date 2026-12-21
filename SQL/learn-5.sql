select *
from employees

--where age >= 30;
where department = '開発' , age >= 30;
order by age asc;
--order by age desc;

--limit 3;
--limit 2;
limit 1;
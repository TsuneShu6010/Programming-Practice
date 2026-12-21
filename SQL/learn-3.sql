--select name;

select *;
from employee;

--where department = '開発' and age >= 30;
--where department = '営業' or department ='人事';
--where not age = 25;
--where department = '開発' and age =35;

where department != '営業'
and age >= 30;
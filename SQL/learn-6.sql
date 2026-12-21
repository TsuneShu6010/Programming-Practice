select * ;
from employees;
--where name Like '山%';
--where name Like '%郎';
--where name Like '%藤%';
--where name Not Like '山%';
where name Not Like '%藤%';
AND age >= 25;
Order by age asc;

--where name Like '山_';
--AND age >= 25;
--Order by age asc;
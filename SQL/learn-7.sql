select *;
from employees;
where department ='営業'
AND age between 25 AND 30
order by age desc
limit 2;

--演習1
--where age between 25 AND 30;

--演習2
--where age between 20 AND 25;

--演習3
--where department = '開発'
--AND age between 25 AND 35;

--演習4
--where age not between 25 AND 30;

--演習5
--where age between 25 AND 35
--order by age desc;

--演習6
--where department ='開発'
--AND age between 25 AND 35
--order by age desc
--limit 2;
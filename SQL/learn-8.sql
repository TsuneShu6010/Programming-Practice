select *;
from employees;
where department IN ('営業','開発');
AND age >= 30;
--数値の指定、否定も可能
--where employees_id not IN(1,3,7);

--演習問題
--演習1
--where department in ('営業','開発');

--演習2
--where department in ('営業','開発','人事');

--演習3
--where employees_id in(1,3,5);

--演習4
--where department not in('営業','開発');

--演習5
--where department in ('営業','開発')
--and age >= 30;

--演習6
--where department in ('営業','開発')
--and age >= 25
--order by age desc
--limit 2;
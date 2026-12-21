/*HAVING:グループ化したデータを絞り込む 以下、countが2以上のものを絞り込む*/
select department,count(*)
from employees
group by department
having count(*) >= 2;

/*whereとの区別:個々のレコードのみを対象にする*/
select department, count(*)
from employees
where department ='営業'
group by department;

/*集計関数との組み合わせ*/
select department,sum(salary)
from employees
group by department
having sum(salary) >= 70000;
/*sumの他、avg,max,minなどがある*/

/*whereと組み合わせる*/
select department,count(*)
from employees
where department in('営業','開発') --ここで営業と開発のみに選択
group by department
having count(*) >= 2; --上記2つからcountが2以上のものに絞り込む

/*order byとの組み合わせ*/
select department,count(*)
from employees
group by department --グループ化
having count(*) >= 2 --2以上のものを選択
order by count(*) desc; --多い順(降順)にする

/*ここから演習問題*/
--演習1
select department,count(*)
from employees
group by department
having count(*) >= 2;
--演習2
select department,sum(salary)
from employees
group by department
having sum(salary) >= 700000;
--演習3
select department,avg(age)
from employees
group by department
having avg(age) >= 30;
--演習4
select department,count(*)
from employees
where department in('営業','開発')
group by department
having count(*) >= 2;
--演習5
select department,sum(salary)
from employees
group by department
having sum(salary) >= 700000
order by sum(salary) desc;
/*部署ごとのカウント数*/
select department, count(*)
from employees
group by department;

/*部署ごとの給与合計*/
select department, sum(salary)
from employees
group by department;

/*部署ごとの平均給与、whereの組み合わせ*/
select department, avg(salary)
from employees
where department in('営業','開発')
group by department;

/*部署ごとの最高,最低給与、oreder byの組み合わせ*/
select department,max(salary),min(salary)
from employees
group by department
order by count(*) desc;

/*演習問題*/
/*演習1*/
select department,count(*)
from employees
group by department; 

/*演習2*/
select department,sum(salary)
from employees
group by department;

/*演習3*/
select department,avg(age)
from employees
group by department;

/*演習4*/
select department,max(salary)
from employees
group by department;

/*演習5*/
select department,count(*)
from employees
where department in('営業','開発')
group by department;

/*演習6*/
select department,sum(salary)
from employees
group by department
order by sum(salary) desc;
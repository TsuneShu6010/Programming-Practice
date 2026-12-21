/*指定したデータの件数を表示*/
select count(*)
from employees;
/*特定のカラム値を数える*/
select count(department)
from employees;
/*合計を求める*/
select sum(salary)
from employees;
/*平均を求める*/
select avg(age)
from employees;
/*最大値と最小値*/
select max(salary)
from employees;

select min(salary)
from employees;

/*演習1*/
select count(*)
from employees;

/*演習2*/
select sum(salary)
from employees;

/*演習3*/
select avg(age)
from employees;

/*演習4*/
select max(salary),min(salary)
from employees;

/*演習5*/
select sum(salary)
from employees
where department="営業";
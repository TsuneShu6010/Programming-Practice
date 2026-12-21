/*union:複数のselectで取得した検索結果を1つにまとめる
特徴:重複するレコードが自動的に削除される*/
select name
from employees
where department_id = 1
union
select name
from employees
where department_id =2;

/*union all:unionと同様だが、重複するレコードを削除しない
上記のunionの部分をunion allにすればヨシ
メリット:unionより処理速度が速い(重複排除処理があるため)
注意点:selectするカラム数を一致させること,
カラムのデータ型を対応する(揃える)こと,
order byは最後に記述すること*/

/*実践問題*/
/*演習1*/
select name
from employees
where department_id =1
union
select name
from employees
where department_id =2;

/*演習2*/
select name
from employees
where department_id =1
union all
select name
from employees
where department_id =2;

/*演習3*/
select name,salary
from employees
where department_id =1
union
select name,salary
from employees
where department_id =2;

/*演習4*/
select employees.name,department.department_name
from employees
inner join department
on employees.department_id = department.department_id
where department.department_name = '営業'
union
select employees.name,department.department_name
from employees
inner join department
on employees.department_id = department.department_id
where department.department_name = '開発'; 

/*演習5*/
select name,department_id,salary
from employees
where department_id =1
union all
select name,department_id,salary
from employees
where department_id =2
order by salary desc;


cloneObject = function(srcObj) {
    // Handle null or undefined or function

    if (null == srcObj || "object" != typeof srcObj )
        return srcObj;
    // Handle the 3 simple types, Number and String and Boolean
    if(srcObj instanceof Number || srcObj instanceof String || srcObj instanceof Boolean)
        return srcObj.valueOf();
    // Handle Date
    if (srcObj instanceof Date) {
        let copy = new Date();
        copy.setTime(srcObj.getTime());
        return copy;
    }
    // Handle Array or Object
    if (srcObj instanceof Object || srcObj instanceof Array) {
        let copy = (srcObj instanceof Array)?[]:{};
        for (let attr in srcObj) {
            if (srcObj.hasOwnProperty(attr))
                try{
                    copy[attr] = srcObj[attr]?cloneObject(srcObj[attr]):srcObj[attr];
                }catch(e){
                    throw e;
                }

        }
        return copy;
    }
    throw new Error("Unable to clone obj! Its type isn't supported.");
}
String.prototype.replaceAll = function(s1,s2){
　　return this.replace(new RegExp(s1,"gm"),s2);
}
/*********************************************************************************
*    FUNCTION:        format
*    PARAMETER:        str    AS String
*    RETURNS:        格式化字符串输出
*   "{0} is not {1}".format("Linux", "Unix")
     输出 :"Linux is not Unix"
**********************************************************************************/
String.prototype.format = function(){
    var args = arguments;
    return this.replace(/\{(\d+)\}/gm, function(ms, p1){return typeof(args[p1]) == 'undefined' ? ms : args[p1]});
}
String.prototype.intval = function(){
    return parseInt(this);
}
String.prototype.trim = function() {
    return this.replace(/^\s+|\s+$/g,"");
}

Array.prototype.indexOf = function(val) {
    for (var i = 0; i < this.length; i++) {
        if (this[i] == val) return i;
    }
    return -1;
};

Array.prototype.remove = function(val) {
    var index = this.indexOf(val);
    if (index > -1) {
        this.splice(index, 1);
    }
};

Array.prototype.remove_index = function(index) {
    if (index > -1) {
        this.splice(index, 1);
    }
};


/*********************************************************************************
*    FUNCTION:        jsGBLen
*    PARAMETER:        str    AS String
*    RETURNS:        获取一个字符串的字节长度
**********************************************************************************/
	function jsGBLen(str)
	{
		var tempI,curChar,gblen
		gblen = 0
		if((str != null)&&(str != ""))
		{
			for(tempI=0;tempI<str.length;tempI++)
			{
				curChar = str.charCodeAt(tempI)
				if(curChar > 255)
					gblen = gblen + 2
				else
					gblen = gblen + 1
			}
		}
		return gblen
	}
/*********************************************************************************
*    FUNCTION:        isInt
*    PARAMETER:        theStr    AS String
*    RETURNS:        TRUE if the passed parameter is an integer, otherwise FALSE
*    CALLS:            isDigit
**********************************************************************************/
function isInt (theStr) {
    var flag = true;

    if (isEmpty(theStr)) { flag=false; }
    else
    {    for (var i=0; i<theStr.length; i++) {
            if (isDigit(theStr.substring(i,i+1)) == false) {
                flag = false; break;
            }
        }
    }
    return(flag);
}
/*********************************************************************************
*    FUNCTION:        isBetween
*    PARAMETERS:        val        AS any value
*                    lo        AS Lower limit to check
*                    hi        AS Higher limit to check
*    CALLS:            NOTHING
*    RETURNS:        TRUE if val is between lo and hi both inclusive, otherwise false.
**********************************************************************************/
function isBetween (val, lo, hi) {
    if ((val < lo) || (val > hi)) { return(false); }
    else { return(true); }
}

/*********************************************************************************
*    FUNCTION:        isDate checks a valid date
*    PARAMETERS:        theStr        AS String
*    CALLS:            isBetween, isInt
*    RETURNS:        TRUE if theStr is a valid date otherwise false.
**********************************************************************************/
function isDate (theStr) {
    var the1st = theStr.indexOf('-');
    var the2nd = theStr.lastIndexOf('-');

    if (the1st == the2nd) { return(false); }
    else {
        var y = theStr.substring(0,the1st);
        var m = theStr.substring(the1st+1,the2nd);
        var d = theStr.substring(the2nd+1,theStr.length);
        var maxDays = 31;

        if (isInt(m)==false || isInt(d)==false || isInt(y)==false) {
            return(false); }
        else if (y.length < 4) { return(false); }
        else if (!isBetween (m, 1, 12)) { return(false); }
        else if (m==4 || m==6 || m==9 || m==11) maxDays = 30;
        else if (m==2) {
            if (y % 4 > 0) maxDays = 28;
            else if (y % 100 == 0 && y % 400 > 0) maxDays = 28;
               else maxDays = 29;
        }
        if (isBetween(d, 1, maxDays) == false) { return(false); }
        else { return(true); }
    }
}
/*********************************************************************************
*    FUNCTION:        isEuDate checks a valid date in British format
*    PARAMETERS:        theStr        AS String
*    CALLS:            isBetween, isInt
*    RETURNS:        TRUE if theStr is a valid date otherwise false.
**********************************************************************************/
function isEuDate (theStr) {
    if (isBetween(theStr.length, 8, 10) == false) { return(false); }
    else {
        var the1st = theStr.indexOf('/');
        var the2nd = theStr.lastIndexOf('/');

        if (the1st == the2nd) { return(false); }
        else {
            var m = theStr.substring(the1st+1,the2nd);
            var d = theStr.substring(0,the1st);
            var y = theStr.substring(the2nd+1,theStr.length);
            var maxDays = 31;

            if (isInt(m)==false || isInt(d)==false || isInt(y)==false) {
                return(false); }
            else if (y.length < 4) { return(false); }
            else if (isBetween (m, 1, 12) == false) { return(false); }
            else if (m==4 || m==6 || m==9 || m==11) maxDays = 30;
            else if (m==2) {
                if (y % 4 > 0) maxDays = 28;
                else if (y % 100 == 0 && y % 400 > 0) maxDays = 28;
                else maxDays = 29;
            }

            if (isBetween(d, 1, maxDays) == false) { return(false); }
            else { return(true); }
        }
    }

}
/********************************************************************************
*   FUNCTION:       Compare Date! Which is the latest!
*   PARAMETERS:     lessDate,moreDate AS String
*   CALLS:          isDate,isBetween
*   RETURNS:        TRUE if lessDate<moreDate
*********************************************************************************/
function isComdate (lessDate , moreDate)
{
    if (!isDate(lessDate)) { return(false);}
    if (!isDate(moreDate)) { return(false);}
    var less1st = lessDate.indexOf('-');
    var less2nd = lessDate.lastIndexOf('-');
    var more1st = moreDate.indexOf('-');
    var more2nd = moreDate.lastIndexOf('-');
    var lessy = lessDate.substring(0,less1st);
    var lessm = lessDate.substring(less1st+1,less2nd);
    var lessd = lessDate.substring(less2nd+1,lessDate.length);
    var morey = moreDate.substring(0,more1st);
    var morem = moreDate.substring(more1st+1,more2nd);
    var mored = moreDate.substring(more2nd+1,moreDate.length);
    var Date1 = new Date(lessy,lessm,lessd);
    var Date2 = new Date(morey,morem,mored);
    if (Date1>Date2) { return(false);}
     return(true);

}

/*********************************************************************************
*    FUNCTION    isEmpty checks if the parameter is empty or null
*    PARAMETER    str        AS String
**********************************************************************************/
function isEmpty (str) {
    if ((str==null)||(str.length==0)) return true;
    else return(false);
}

/*********************************************************************************
*    FUNCTION:        isReal
*    PARAMETER:    heStr    AS String
                        decLen    AS Integer (how many digits after period)
*    RETURNS:        TRUE if theStr is a float, otherwise FALSE
*    CALLS:            isInt
**********************************************************************************/
function isReal (theStr, decLen) {
    var dot1st = theStr.indexOf('.');
    var dot2nd = theStr.lastIndexOf('.');
    var OK = true;

    if (isEmpty(theStr)) return false;

    if (dot1st == -1) {
        if (!isInt(theStr)) return(false);
        else return(true);
    }

    else if (dot1st != dot2nd) return (false);
    else if (dot1st==0) return (false);
    else {
        var intPart = theStr.substring(0, dot1st);
        var decPart = theStr.substring(dot2nd+1);

        if (decPart.length > decLen) return(false);
        else if (!isInt(intPart) || !isInt(decPart)) return (false);
        else if (isEmpty(decPart)) return (false);
        else return(true);
    }
}

/*********************************************************************************
*    FUNCTION:        isEmail
*    PARAMETER:        String (Email Address)
*    RETURNS:        TRUE if the String is a valid Email address
*                    FALSE if the passed string is not a valid Email Address
*    EMAIL FORMAT:    AnyName@EmailServer e.g; webmaster@hotmail.com
*                    @ sign can appear only once in the email address.
*********************************************************************************/
function isEmail (theStr) {
	  var atIndex = theStr.indexOf('@');
    var dotIndex = theStr.indexOf('.', atIndex);
    var flag = true;
    theSub = theStr.substring(0, dotIndex+1)

    if ((atIndex < 1)||(atIndex != theStr.lastIndexOf('@'))||(dotIndex < atIndex + 2)||(theStr.length <= theSub.length))
    {
      //alert(":"+(atIndex < 1)+";"+(atIndex != theStr.lastIndexOf('@'))+";"+(dotIndex < atIndex + 2)+";"+(theStr.length <= theSub.length))
      return(false); }
    else { return(true); }
}
/*********************************************************************************
*    FUNCTION:        newWindow
*    PARAMETERS:        doc         ->    Document to open in the new window
                    hite     ->    Height of the new window
                    wide     ->    Width of the new window
                    bars    ->    1-Scroll bars = YES 0-Scroll Bars = NO
                    resize     ->    1-Resizable = YES 0-Resizable = NO
*    CALLS:            NONE
*    RETURNS:        New window instance
**********************************************************************************/
function newWindow (doc, hite, wide, bars, resize) {
    var winNew="_blank";
    var opt="toolbar=0,location=0,directories=0,status=0,menubar=0,";
    opt+=("scrollbars="+bars+",");
    opt+=("resizable="+resize+",");
    opt+=("width="+wide+",");
    opt+=("height="+hite);
    winHandle=window.open(doc,winNew,opt);
    return;
}
/*********************************************************************************
*    FUNCTION:        DecimalFormat
*    PARAMETERS:        paramValue -> Field value
*    CALLS:                NONE
*    RETURNS:        Formated string
**********************************************************************************/
function DecimalFormat (paramValue) {
    var intPart = parseInt(paramValue);
    var decPart =Math.round(parseFloat(paramValue - intPart)*100)/100 ;

    str = "";
    if ((decPart == 0) || (decPart == null)) str += (intPart + ".00");
    else
    {
      strdecPart = ""+decPart+"000";
      str += (intPart + strdecPart.substring(1,4));
    }

    return (str);
}


/*********************************************************************************
*    EO_JSLib.js
*   javascript正则表达式检验
**********************************************************************************/


//校验是否全由数字组成
function isDigit(s)
{
    var patrn=/^[0-9]{1,20}$/;
    if (!patrn.exec(s)) return false
    return true
}

//校验是否全由数字组成(1-28位)
function isDigit28(s)
{
    var patrn=/^[0-9]{1,28}$/;
    if (!patrn.exec(s)) return false
    return true
}

//校验字符串：只能输入1-100个以字母开头、可带数字、“_”、“.”的字串
function isValidString(s)
{
    var patrn=/^[a-zA-Z]{1}([a-zA-Z0-9]|[._]){1,100}$/;
    if (!patrn.exec(s)) return false
    return true
}

//校验登录名：只能输入5-20个以字母开头、可带数字、“_”、“.”的字串
function isRegisterUserName(s)
{
    var patrn=/^[a-zA-Z]{1}([a-zA-Z0-9]|[._]){4,19}$/;
    if (!patrn.exec(s))
	{
		return false;
	}
	if (s.substring(0,2).toLowerCase()=="ad" || s.substring(0,2).toLowerCase()=="ln")
	{
		return false;
	}
    return true;
}

//校验管理用户登录名：只能输入1-10个以字母开头、可带数字、“_”、“.”的字串
function isAdminUserName(s)
{
    var patrn=/^[a-zA-Z0-9]{1}([a-zA-Z0-9]|[._]){0,9}$/;
    if (!patrn.exec(s)) return false
    return true
}

//校验管理用户登录名：只能输入5-20个以字母开头、可带数字、“_”、“.”、“@”的字串
function isUserName(s)
{
    var patrn=/^[a-zA-Z0-9]{1}([a-zA-Z0-9]|[._@]){4,19}$/;
    if (!patrn.exec(s)) return false
    return true
}

//校验用户姓名：只能输入1-30个以字母开头的字串
function isTrueName(s)
{
    var patrn=/^[a-zA-Z]{1,30}$/;
    if (!patrn.exec(s)) return false
    return true
}

//校验密码：只能输入5-10个字母、数字、下划线
function isPasswd(s)
{
    var patrn=/^(\w){4,10}$/;
    if (!patrn.exec(s)) return false
    return true
}

//校验密码：只能输入6-16个字母、数字、下划线
function isPasswd2(s)
{
    var patrn=/^(\w){5,16}$/;
    if (!patrn.exec(s)) return false
    return true
}

//校验普通电话、传真号码：可以“+”开头，除数字外，可含有“-”
function isTel(s)
{
    //var patrn=/^[+]{0,1}(\d){1,3}[ ]?([-]?(\d){1,12})+$/;
    var patrn=/^[+]{0,1}(\d){1,3}[ ]?([-]?((\d)|[ ]){1,12})+$/;
    if (!patrn.exec(s)) return false
    return true
}

//校验手机号码：必须以数字开头，除数字外，可含有“-”
function isMobil(s)
{
    var patrn=/^[+]{0,1}(\d){1,3}[ ]?([-]?((\d)|[ ]){1,12})+$/;
    if (!patrn.exec(s)) return false
    return true
}

//校验邮政编码
function isPostalCode(s)
{

    var patrn=/^[0-9]{3,9}$/;
    if (!patrn.exec(s)) return false
    return true
}


//校验身份证号
function isIDCard(s)
{
    var patrn=/^[0-9]{1}([a-zA-Z0-9 ]){14,19}$/;
    if (!patrn.exec(s)) return false
    return true
}

//校验搜索关键字
function isSearch(s)
{
    var patrn="/^[^`~!@#$%^&*()+=|\\\][\]\{\}:;\'\,.<>/?]{1}[^`~!@$%^&()+=|\\\][\]\{\}:;\'\,.<>?]{0,19}$/";
    if (!patrn.exec(s)) return false
    return true
}


function isIP(s)  //by zergling
{
    var patrn=/^[0-9.]{1,20}$/;
    if (!patrn.exec(s)) return false
    return true
}

function need_input(sForm)//通用文本域校验 by l_dragon
{
    for(i=0;i<sForm.length;i++)
    {
	    if(sForm[i].tagName.toUpperCase()=="INPUT" &&sForm[i].type.toUpperCase()=="TEXT" && (sForm[i].title!=""))

	         if(sForm[i].value=="")//
	         {
	         sWarn=sForm[i].title+"不能为空!";
	         alert(sWarn);
	         sForm[i].focus();
	         return false;
	        }
   }
return true;
}


function showCal(obj)
{
    if (!obj) var obj = event.srcElement;
    var obDate;
    if ( obj.value == "" ) {
        obDate = new Date();
    } else {
        var obList = obj.value.split( "-" );
        obDate = new Date( obList[0], obList[1]-1, obList[2] );
    }

    var retVal = showModalDialog( "../common/calendar/calendar.jsp", obDate,
        "dialogWidth=206px; dialogHeight=206px; help=no; scroll=no; status=no; " );

    if ( typeof(retVal) != "undefined" ) {
        var year = retVal.getFullYear();
        var month = retVal.getMonth()+1;
        var day = retVal.getDate();
		if (month<10 || month.length==1)
		{
			month = "0"+month;
		}
		if (day<10 || day.length==1)
		{
			day = "0"+day;
		}
        obj.value =year + "-" + month + "-" + day;
    }
}

function checkDate(obj)
{
	 if (!obj) var obj = event.srcElement;
    if ( obj.value == "" ) {
    }
	else
	{
		var thisDate = obj.value;
		if (!isDate (thisDate))
		{
			alert("请输入正确的日期！格式为 YYYY-MM-DD");
			event.srcElement.focus()
		}else
		{
			 var the1st = thisDate.indexOf('-');
			 var the2nd = thisDate.lastIndexOf('-');

			var year = thisDate.substring(0,the1st);
			var month = thisDate.substring(the1st+1,the2nd);
			var day = thisDate.substring(the2nd+1,thisDate.length);

			if (month<10 || month.length==1)
			{
				month = "0"+month;
			}
			if (day<10 || day.length==1)
			{
				day = "0"+day;
			}
			obj.value =year + "-" + month + "-" + day;
		}
	}
}

/**
* function of string
* 去掉字符串前后的空格
* create by lanhaibin,2007-09-17
*/
function trim(str) {
	return str.replace(/^\s+|\s+$/g,"");
}




function formatDate(obj)
{
	if (!obj) var obj = event.srcElement;
    if ( obj.value == "" ) {

    }
	else
	{
		var thisDate = obj.value;

		var the1st = thisDate.indexOf('-');
		var the2nd = thisDate.lastIndexOf('-');

		var year = thisDate.substring(0,the1st);
		var month = thisDate.substring(the1st+1,the2nd);
		var day = thisDate.substring(the2nd+1,thisDate.length);

		if (month<10 && month.length==1)
		{
			month = "0"+month;
		}
		if (day<10 && day.length==1)
		{
			day = "0"+day;
		}
		obj.value =year + "-" + month + "-" + day;
		//obj.value =year + "-" + month;
	}
}
function ParseDate(dateStr,spliter){
	var dateValues=dateStr.split(spliter);
	var rtnDate=new Date(dateValues[0],parseInt(dateValues[1])-1,dateValues[2]);
	return rtnDate;
}
Date.prototype.Format = function(fmt)
{ //author: meizz
 	 var o = {
    "M+" : this.getMonth()+1,                 //月份
    "d+" : this.getDate(),                    //日
    "h+" : this.getHours(),                   //小时
    "m+" : this.getMinutes(),                 //分
    "s+" : this.getSeconds(),                 //秒
    "q+" : Math.floor((this.getMonth()+3)/3), //季度
    "S"  : this.getMilliseconds()             //毫秒
	};
	if(/(y+)/.test(fmt))
		fmt=fmt.replace(RegExp.$1, (this.getFullYear()+"").substr(4 - RegExp.$1.length));
	for(var k in o)
		if(new RegExp("("+ k +")").test(fmt))
			fmt = fmt.replace(RegExp.$1, (RegExp.$1.length==1) ? (o[k]) : (("00"+ o[k]).substr((""+ o[k]).length)));
	return fmt;
}
//返回当前时间到今日0点的 五分钟数量
Date.prototype.GetFiveMinutesCount = function(){
	return Math.floor(this.getHours()*12+this.getMinutes()/5);
}
Date.prototype.getMonthLastDay = function()
{ //author: meizz
	var buf=new Date(this);
	this.setMonth(this.getMonth()+1);
	this.setDate(0);
	return this.getDate();
}
Date.prototype.addDate = function(dx)
{ //author: meizz
	this.setDate(this.getDate()+dx);
	return this.getDate();
}
Date.prototype.add_year = function(dx)
{ //author: meizz
	this.setFullYear(this.getFullYear()+dx);
	return this.getFullYear();
}
//计算日期天数差异
Date.prototype.DayDiff = function(dif_date)
{ //author: pickup
    var startTime = this.getTime()
    var endTime = dif_date.getTime();
    var dates =Math.round(Math.abs((startTime - endTime))/(1000*60*60*24));
    return  dates;
}


Array.prototype.Total = function()
{
	var sum=0;
	for(aI=0;aI<this.length;aI++){
		sum+=parseInt(this[aI]);
	}
	return sum;
}
Array.prototype.insert = function (index, item) {
  this.splice(index, 0, item);
}
Array.prototype.has = function (item) {
    var ai=0
    for(ai=0;ai<this.length;ai++){
        if(this[ai]==item){
            return true;
        }
    }
    return false;
}
Array.prototype.removeItem = function (item) {
    var ai=0
    for(ai=0;ai<this.length;ai++){
        if(this[ai]==item){
            this.splice(ai,1);
            return true
        }
    }
    return false;
}
CanvasRenderingContext2D.prototype.dashedLineTo = function (fromX, fromY, toX, toY, pattern) {
    // default interval distance -> 5px
    if (typeof pattern === "undefined") {
        pattern = 5;
    }
    // calculate the delta x and delta y
    var dx = (toX - fromX);
    var dy = (toY - fromY);
    var distance = Math.floor(Math.sqrt(dx*dx + dy*dy));
    var dashlineInteveral = (pattern <= 0) ? distance : (distance/pattern);
    var deltay = (dy/distance) * pattern;
    var deltax = (dx/distance) * pattern;
    // draw dash line
    this.beginPath();
    for(var dl=0; dl<dashlineInteveral; dl++) {
        if(dl%2) {
            this.lineTo(fromX + dl*deltax, fromY + dl*deltay);
        } else {
            this.moveTo(fromX + dl*deltax, fromY + dl*deltay);
        }
    }
    this.closePath();
    this.stroke();
};
//StringBuffer类定义
 function StringBuffer() {
 this._strings = new Array;
 }
 StringBuffer.prototype.append = function (str) {
 this._strings.push(str);
 };
 StringBuffer.prototype.toString = function () {
 return this._strings.join("");
 };


 //产生 firstValue至lastValue间的随机数
 function selectFrom(firstValue,lastValue){
    var iChoces = Math.abs(lastValue - firstValue) + 1;
    return Math.floor(Math.random() * iChoces + firstValue);
}

/*字典 Dictionary类*/
function Dictionary() {
    this.add = add;
    this.datastore = new Array();
    this.keys =new Array()
    this.find = find;
    this.remove = remove;
    this.showAll = showAll;
    this.count = count;
    this.clear = clear;
    this.update =update;
    this.remove_key =remove_key
    this.remove_key_from_array =remove_key_from_array

}
function add(key, value) {
    this.datastore[key] = value;
    this.keys.push(key)
}

function update(key, value) {
    this.remove(key)
    this.datastore[key] = value;
}
function find(key) {
    return this.datastore[key];
}
function remove_key(key){
    delete this.datastore[key];
    this.remove_key_from_array(key)
}

function remove(key) {
    delete this.datastore[key];
}

function remove_key_from_array(key){
    for(ki=0;ki<this.keys.length;ki++){
        if(this.keys[ki]==key){
            this.keys.splice(ki,1);
            return
        }
    }
}

function showAll() {
    var str = "";
    for(var key in this.datastore) {
        str += key + " -> " + this.datastore[key] + ";  "
    }
    return str;
}

function count() {
    /*var ss = Object.keys(this.datastore).length;
    console.log("ssss   "+ss);
    return Object.keys(this.datastore).length;*/
    /**/
    var n = 0;
    for(var key in Object.keys(this.datastore)) {
        ++n;
    }
    return n;
}

function clear() {
    for(var key in this.datastore) {
        delete this.datastore[key];
    }
    this.keys=[]
}
	/**
	 * jQuery MD5 hash algorithm function
	 *
	 * 	<code>
	 * 		Calculate the md5 hash of a String
	 * 		String $.md5 ( String str )
	 * 	</code>
	 *
	 * Calculates the MD5 hash of str using the » RSA Data Security, Inc. MD5 Message-Digest Algorithm, and returns that hash.
	 * MD5 (Message-Digest algorithm 5) is a widely-used cryptographic hash function with a 128-bit hash value. MD5 has been employed in a wide variety of security applications, and is also commonly used to check the integrity of data. The generated hash is also non-reversable. Data cannot be retrieved from the message digest, the digest uniquely identifies the data.
	 * MD5 was developed by Professor Ronald L. Rivest in 1994. Its 128 bit (16 byte) message digest makes it a faster implementation than SHA-1.
	 * This script is used to process a variable length message into a fixed-length output of 128 bits using the MD5 algorithm. It is fully compatible with UTF-8 encoding. It is very useful when u want to transfer encrypted passwords over the internet. If you plan using UTF-8 encoding in your project don't forget to set the page encoding to UTF-8 (Content-Type meta tag).
	 * This function orginally get from the WebToolkit and rewrite for using as the jQuery plugin.
	 *
	 * Example
	 * 	Code
	 * 		<code>
	 * 			$.md5("I'm Persian.");
	 * 		</code>
	 * 	Result
	 * 		<code>
	 * 			"b8c901d0f02223f9761016cfff9d68df"
	 * 		</code>
	 *
	 * @alias Muhammad Hussein Fattahizadeh < muhammad [AT] semnanweb [DOT] com >
	 * @link http://www.semnanweb.com/jquery-plugin/md5.html
	 * @see http://www.webtoolkit.info/
	 * @license http://www.gnu.org/licenses/gpl.html [GNU General Public License]
	 * @param {jQuery} {md5:function(string))
	 * @return string
	 */
	(function($){
		var rotateLeft = function(lValue, iShiftBits) {
			return (lValue << iShiftBits) | (lValue >>> (32 - iShiftBits));
		}
		var addUnsigned = function(lX, lY) {
			var lX4, lY4, lX8, lY8, lResult;
			lX8 = (lX & 0x80000000);
			lY8 = (lY & 0x80000000);
			lX4 = (lX & 0x40000000);
			lY4 = (lY & 0x40000000);
			lResult = (lX & 0x3FFFFFFF) + (lY & 0x3FFFFFFF);
			if (lX4 & lY4) return (lResult ^ 0x80000000 ^ lX8 ^ lY8);
			if (lX4 | lY4) {
				if (lResult & 0x40000000) return (lResult ^ 0xC0000000 ^ lX8 ^ lY8);
				else return (lResult ^ 0x40000000 ^ lX8 ^ lY8);
			} else {
				return (lResult ^ lX8 ^ lY8);
			}
		}
		var F = function(x, y, z) {
			return (x & y) | ((~ x) & z);
		}
		var G = function(x, y, z) {
			return (x & z) | (y & (~ z));
		}
		var H = function(x, y, z) {
			return (x ^ y ^ z);
		}
		var I = function(x, y, z) {
			return (y ^ (x | (~ z)));
		}
		var FF = function(a, b, c, d, x, s, ac) {
			a = addUnsigned(a, addUnsigned(addUnsigned(F(b, c, d), x), ac));
			return addUnsigned(rotateLeft(a, s), b);
		};
		var GG = function(a, b, c, d, x, s, ac) {
			a = addUnsigned(a, addUnsigned(addUnsigned(G(b, c, d), x), ac));
			return addUnsigned(rotateLeft(a, s), b);
		};
		var HH = function(a, b, c, d, x, s, ac) {
			a = addUnsigned(a, addUnsigned(addUnsigned(H(b, c, d), x), ac));
			return addUnsigned(rotateLeft(a, s), b);
		};
		var II = function(a, b, c, d, x, s, ac) {
			a = addUnsigned(a, addUnsigned(addUnsigned(I(b, c, d), x), ac));
			return addUnsigned(rotateLeft(a, s), b);
		};
		var convertToWordArray = function(string) {
			var lWordCount;
			var lMessageLength = string.length;
			var lNumberOfWordsTempOne = lMessageLength + 8;
			var lNumberOfWordsTempTwo = (lNumberOfWordsTempOne - (lNumberOfWordsTempOne % 64)) / 64;
			var lNumberOfWords = (lNumberOfWordsTempTwo + 1) * 16;
			var lWordArray = Array(lNumberOfWords - 1);
			var lBytePosition = 0;
			var lByteCount = 0;
			while (lByteCount < lMessageLength) {
				lWordCount = (lByteCount - (lByteCount % 4)) / 4;
				lBytePosition = (lByteCount % 4) * 8;
				lWordArray[lWordCount] = (lWordArray[lWordCount] | (string.charCodeAt(lByteCount) << lBytePosition));
				lByteCount++;
			}
			lWordCount = (lByteCount - (lByteCount % 4)) / 4;
			lBytePosition = (lByteCount % 4) * 8;
			lWordArray[lWordCount] = lWordArray[lWordCount] | (0x80 << lBytePosition);
			lWordArray[lNumberOfWords - 2] = lMessageLength << 3;
			lWordArray[lNumberOfWords - 1] = lMessageLength >>> 29;
			return lWordArray;
		};
		var wordToHex = function(lValue) {
			var WordToHexValue = "", WordToHexValueTemp = "", lByte, lCount;
			for (lCount = 0; lCount <= 3; lCount++) {
				lByte = (lValue >>> (lCount * 8)) & 255;
				WordToHexValueTemp = "0" + lByte.toString(16);
				WordToHexValue = WordToHexValue + WordToHexValueTemp.substr(WordToHexValueTemp.length - 2, 2);
			}
			return WordToHexValue;
		};
		var uTF8Encode = function(string) {
			string = string.replace(/\x0d\x0a/g, "\x0a");
			var output = "";
			for (var n = 0; n < string.length; n++) {
				var c = string.charCodeAt(n);
				if (c < 128) {
					output += String.fromCharCode(c);
				} else if ((c > 127) && (c < 2048)) {
					output += String.fromCharCode((c >> 6) | 192);
					output += String.fromCharCode((c & 63) | 128);
				} else {
					output += String.fromCharCode((c >> 12) | 224);
					output += String.fromCharCode(((c >> 6) & 63) | 128);
					output += String.fromCharCode((c & 63) | 128);
				}
			}
			return output;
		};
		$.extend({
			md5: function(string) {
				var x = Array();
				var k, AA, BB, CC, DD, a, b, c, d;
				var S11=7, S12=12, S13=17, S14=22;
				var S21=5, S22=9 , S23=14, S24=20;
				var S31=4, S32=11, S33=16, S34=23;
				var S41=6, S42=10, S43=15, S44=21;
				string = uTF8Encode(string);
				x = convertToWordArray(string);
				a = 0x67452301; b = 0xEFCDAB89; c = 0x98BADCFE; d = 0x10325476;
				for (k = 0; k < x.length; k += 16) {
					AA = a; BB = b; CC = c; DD = d;
					a = FF(a, b, c, d, x[k+0],  S11, 0xD76AA478);
					d = FF(d, a, b, c, x[k+1],  S12, 0xE8C7B756);
					c = FF(c, d, a, b, x[k+2],  S13, 0x242070DB);
					b = FF(b, c, d, a, x[k+3],  S14, 0xC1BDCEEE);
					a = FF(a, b, c, d, x[k+4],  S11, 0xF57C0FAF);
					d = FF(d, a, b, c, x[k+5],  S12, 0x4787C62A);
					c = FF(c, d, a, b, x[k+6],  S13, 0xA8304613);
					b = FF(b, c, d, a, x[k+7],  S14, 0xFD469501);
					a = FF(a, b, c, d, x[k+8],  S11, 0x698098D8);
					d = FF(d, a, b, c, x[k+9],  S12, 0x8B44F7AF);
					c = FF(c, d, a, b, x[k+10], S13, 0xFFFF5BB1);
					b = FF(b, c, d, a, x[k+11], S14, 0x895CD7BE);
					a = FF(a, b, c, d, x[k+12], S11, 0x6B901122);
					d = FF(d, a, b, c, x[k+13], S12, 0xFD987193);
					c = FF(c, d, a, b, x[k+14], S13, 0xA679438E);
					b = FF(b, c, d, a, x[k+15], S14, 0x49B40821);
					a = GG(a, b, c, d, x[k+1],  S21, 0xF61E2562);
					d = GG(d, a, b, c, x[k+6],  S22, 0xC040B340);
					c = GG(c, d, a, b, x[k+11], S23, 0x265E5A51);
					b = GG(b, c, d, a, x[k+0],  S24, 0xE9B6C7AA);
					a = GG(a, b, c, d, x[k+5],  S21, 0xD62F105D);
					d = GG(d, a, b, c, x[k+10], S22, 0x2441453);
					c = GG(c, d, a, b, x[k+15], S23, 0xD8A1E681);
					b = GG(b, c, d, a, x[k+4],  S24, 0xE7D3FBC8);
					a = GG(a, b, c, d, x[k+9],  S21, 0x21E1CDE6);
					d = GG(d, a, b, c, x[k+14], S22, 0xC33707D6);
					c = GG(c, d, a, b, x[k+3],  S23, 0xF4D50D87);
					b = GG(b, c, d, a, x[k+8],  S24, 0x455A14ED);
					a = GG(a, b, c, d, x[k+13], S21, 0xA9E3E905);
					d = GG(d, a, b, c, x[k+2],  S22, 0xFCEFA3F8);
					c = GG(c, d, a, b, x[k+7],  S23, 0x676F02D9);
					b = GG(b, c, d, a, x[k+12], S24, 0x8D2A4C8A);
					a = HH(a, b, c, d, x[k+5],  S31, 0xFFFA3942);
					d = HH(d, a, b, c, x[k+8],  S32, 0x8771F681);
					c = HH(c, d, a, b, x[k+11], S33, 0x6D9D6122);
					b = HH(b, c, d, a, x[k+14], S34, 0xFDE5380C);
					a = HH(a, b, c, d, x[k+1],  S31, 0xA4BEEA44);
					d = HH(d, a, b, c, x[k+4],  S32, 0x4BDECFA9);
					c = HH(c, d, a, b, x[k+7],  S33, 0xF6BB4B60);
					b = HH(b, c, d, a, x[k+10], S34, 0xBEBFBC70);
					a = HH(a, b, c, d, x[k+13], S31, 0x289B7EC6);
					d = HH(d, a, b, c, x[k+0],  S32, 0xEAA127FA);
					c = HH(c, d, a, b, x[k+3],  S33, 0xD4EF3085);
					b = HH(b, c, d, a, x[k+6],  S34, 0x4881D05);
					a = HH(a, b, c, d, x[k+9],  S31, 0xD9D4D039);
					d = HH(d, a, b, c, x[k+12], S32, 0xE6DB99E5);
					c = HH(c, d, a, b, x[k+15], S33, 0x1FA27CF8);
					b = HH(b, c, d, a, x[k+2],  S34, 0xC4AC5665);
					a = II(a, b, c, d, x[k+0],  S41, 0xF4292244);
					d = II(d, a, b, c, x[k+7],  S42, 0x432AFF97);
					c = II(c, d, a, b, x[k+14], S43, 0xAB9423A7);
					b = II(b, c, d, a, x[k+5],  S44, 0xFC93A039);
					a = II(a, b, c, d, x[k+12], S41, 0x655B59C3);
					d = II(d, a, b, c, x[k+3],  S42, 0x8F0CCC92);
					c = II(c, d, a, b, x[k+10], S43, 0xFFEFF47D);
					b = II(b, c, d, a, x[k+1],  S44, 0x85845DD1);
					a = II(a, b, c, d, x[k+8],  S41, 0x6FA87E4F);
					d = II(d, a, b, c, x[k+15], S42, 0xFE2CE6E0);
					c = II(c, d, a, b, x[k+6],  S43, 0xA3014314);
					b = II(b, c, d, a, x[k+13], S44, 0x4E0811A1);
					a = II(a, b, c, d, x[k+4],  S41, 0xF7537E82);
					d = II(d, a, b, c, x[k+11], S42, 0xBD3AF235);
					c = II(c, d, a, b, x[k+2],  S43, 0x2AD7D2BB);
					b = II(b, c, d, a, x[k+9],  S44, 0xEB86D391);
					a = addUnsigned(a, AA);
					b = addUnsigned(b, BB);
					c = addUnsigned(c, CC);
					d = addUnsigned(d, DD);
				}
				var tempValue = wordToHex(a) + wordToHex(b) + wordToHex(c) + wordToHex(d);
				return tempValue.toLowerCase();
			}
		});
	})(jQuery);

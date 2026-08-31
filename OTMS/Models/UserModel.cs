using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace OTMS.Models
{
    public class Userlogin
    {
        public void assignUserID(int UserID,int Role,int UserTypeID)
        {
            try
            {
                HttpContext.Current.Session["UserID"] = (object)UserID;
                HttpContext.Current.Session["UserRole"] = (object)Role;
                HttpContext.Current.Session["UserTypeID"] = (object)UserTypeID;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        public int? GetUserID()
        {
            try
            {
                return new int?((int)HttpContext.Current.Session["UserID"]);
            }
            catch (Exception ex)
            {
                return new int?();
            }
        }
        public int? GetUserTypeId()
        {
            try
            {
                return new int?((int)HttpContext.Current.Session["UserTypeID"]);
            }
            catch (Exception ex)
            {
                return new int?();
            }
        }
        public int? GetUserRoleID()
        {
            try
            {
                return new int?((int)HttpContext.Current.Session["UserRole"]);
            }
            catch (Exception ex)
            {
                return new int?();
            }
        }

        

        public void assingID()
        {
            try
            {
                HttpContext.Current.Session["UserID"] = (object)null;
                HttpContext.Current.Session["UserRole"] = (object)null;
                HttpContext.Current.Session["UserTypeID"] = (object)null;
            }
            catch (Exception ex)
            {
            }
        }
    }
}
using System.Collections.Generic;

public interface IForm
{
    IList<FormList> GetForms(int Id = 0);
}

public class FormList
{
    public int AutoId { get; set; }
    public string FormJson { get; set; }
    public string Name { get; set; }
    public string Category { get; set; }
}